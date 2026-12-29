/* Adds one received material to js/data/courses-data.js, then checks the result with tools/check-data.cjs.
 *
 * GitHub Actions and the local listener run it with the payload in PAYLOAD or in a JSON file:
 *   node tools/add_material_from_webhook.js payload.json [--dry-run]
 */

const fs = require('node:fs');
const path = require('node:path');
const {execFileSync} = require('node:child_process');

const COURSES_DATA_PATH = path.resolve(__dirname, '../js/data/courses-data.js');

const ALLOWED_TYPES = new Set(['lecture', 'section', 'assignment', 'task']);
const ALLOWED_HOSTS = new Set([
  'drive.google.com',
  'docs.google.com',
  'youtube.com',
  'www.youtube.com',
  'm.youtube.com',
  'youtu.be',
  'github.com',
  'ahm-333.github.io',
  'raw.githubusercontent.com',
  'onedrive.live.com',
  '1drv.ms',
  'forms.gle'
]);

const CONTROL_CHAR_RE = /[\u0000-\u001f\u007f]/;
const COURSE_ID_RE = /^[a-z0-9-]+$/;
const DRIVE_ID_RE = /^[A-Za-z0-9_-]{10,128}$/;

function escapeRegExp(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function validateUrl(rawUrl) {
  if (typeof rawUrl !== 'string') {
    throw new Error('URL must be a string.');
  }
  const trimmed = rawUrl.trim();
  if (!trimmed) {
    throw new Error('URL must not be empty.');
  }
  if (CONTROL_CHAR_RE.test(trimmed)) {
    throw new Error('URL contains forbidden control characters.');
  }
  let parsed;
  try {
    parsed = new URL(trimmed);
  } catch (_) {
    throw new Error(`Invalid URL: '${trimmed}'`);
  }
  if (parsed.protocol !== 'https:') {
    throw new Error(`Disallowed URL scheme '${parsed.protocol}'; only https: is permitted.`);
  }
  const hostname = parsed.hostname.toLowerCase();
  if (!ALLOWED_HOSTS.has(hostname)) {
    throw new Error(`Disallowed URL host '${hostname}'.`);
  }
  return parsed.href;
}

function normalizeDriveUrls(driveId, givenUrl) {
  let validatedUrl = '';
  if (givenUrl !== undefined && givenUrl !== null && String(givenUrl).trim() !== '') {
    validatedUrl = validateUrl(String(givenUrl));
  }

  let id = '';
  if (driveId !== undefined && driveId !== null && String(driveId).trim() !== '') {
    const candidate = String(driveId).trim();
    if (!DRIVE_ID_RE.test(candidate)) {
      throw new Error(`Invalid driveId format: '${candidate}'`);
    }
    id = candidate;
  } else if (validatedUrl) {
    const parsed = new URL(validatedUrl);
    if (parsed.hostname.toLowerCase() === 'drive.google.com') {
      const pathMatch = parsed.pathname.match(/\/(?:file\/d|drive\/folders)\/([A-Za-z0-9_-]{10,128})/);
      const queryId = parsed.searchParams.get('id');
      if (pathMatch) id = pathMatch[1];
      else if (queryId && DRIVE_ID_RE.test(queryId)) id = queryId;
    }
  }

  if (!id && !validatedUrl) {
    throw new Error('A valid https:// URL or driveId is required.');
  }

  if (!id) {
    return {
      driveId: '',
      driveViewUrl: validatedUrl,
      drivePreviewUrl: validatedUrl,
      driveDownloadUrl: validatedUrl
    };
  }

  return {
    driveId: id,
    driveViewUrl: `https://drive.google.com/file/d/${id}/view`,
    drivePreviewUrl: `https://drive.google.com/file/d/${id}/preview`,
    driveDownloadUrl: `https://drive.google.com/uc?export=download&id=${id}`
  };
}

function validatePayload(payload) {
  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    throw new Error('Payload must be a JSON object.');
  }
  if (typeof payload.courseId !== 'string' || !COURSE_ID_RE.test(payload.courseId)) {
    throw new Error(`Invalid or missing courseId: '${payload.courseId}'`);
  }
  if (typeof payload.type !== 'string' || !ALLOWED_TYPES.has(payload.type)) {
    throw new Error(`Invalid or disallowed material type: '${payload.type}'`);
  }
  const driveInfo = normalizeDriveUrls(
    payload.driveId,
    payload.driveUrl || payload.driveViewUrl || payload.url
  );
  return {courseId: payload.courseId, type: payload.type, driveInfo};
}

function loadPayload(argv = process.argv, env = process.env) {
  let rawPayload = env.PAYLOAD;
  if (!rawPayload && argv[2] && !argv[2].startsWith('--')) {
    if (argv[2].startsWith('{')) {
      rawPayload = argv[2];
    } else if (fs.existsSync(argv[2])) {
      rawPayload = fs.readFileSync(argv[2], 'utf-8');
    }
  }

  if (rawPayload) {
    rawPayload = rawPayload.replace(/^\uFEFF/, '').trim();
  }

  if (!rawPayload) {
    throw new Error('Usage: node add_material_from_webhook.js <json-file-or-string> or set PAYLOAD env var');
  }

  try {
    return JSON.parse(rawPayload);
  } catch (e) {
    throw new Error(`Failed to parse payload JSON: ${e.message}`);
  }
}

// Position of the bracket that closes the list opened right before `start`. Brackets inside text do not count.
function findListEnd(fileText, start) {
  const tokens = /"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`|\/\/[^\n]*|\/\*[\s\S]*?\*\/|[[\]]/g;
  tokens.lastIndex = start;
  let depth = 1;
  for (let token = tokens.exec(fileText); token; token = tokens.exec(fileText)) {
    if (token[0] === '[') depth += 1;
    if (token[0] === ']') depth -= 1;
    if (depth === 0) return token.index;
  }
  throw new Error('The list is not closed.');
}

// Appends the item, so the course keeps its order: the newest material comes last.
function insertMaterialIntoCoursesText(fileText, courseId, targetArrayName, formattedItem) {
  if (!COURSE_ID_RE.test(String(courseId))) {
    throw new Error(`Invalid courseId: '${courseId}'`);
  }
  const escapedCourseId = escapeRegExp(courseId);
  const courseIdRegex = new RegExp(`^([ \\t]*)(["']?)id\\2:\\s*["']${escapedCourseId}["']`, 'm');
  const courseMatch = courseIdRegex.exec(fileText);
  if (!courseMatch) {
    throw new Error(`Could not locate course with id '${courseId}' in file text.`);
  }

  const courseIndent = courseMatch[1];
  const courseStartIndex = courseMatch.index;

  // Enforce next-course boundary guard at the same course-level indentation so inserts never bleed across courses.
  const nextCourseRegex = new RegExp(`^${escapeRegExp(courseIndent)}(["']?)id\\1:\\s*["'][a-z0-9-]+["']`, 'gm');
  nextCourseRegex.lastIndex = courseStartIndex + courseMatch[0].length;
  const nextCourseMatch = nextCourseRegex.exec(fileText);
  const courseEndIndex = nextCourseMatch ? nextCourseMatch.index : fileText.length;

  const courseSlice = fileText.slice(courseStartIndex, courseEndIndex);
  const arrayHeaderRegex = new RegExp(`(["']?)${escapeRegExp(targetArrayName)}\\1:\\s*\\[`);
  const arrayMatch = arrayHeaderRegex.exec(courseSlice);

  if (!arrayMatch) {
    throw new Error(`Could not find array '${targetArrayName}: [' within course '${courseId}'.`);
  }

  const listEnd = findListEnd(fileText, courseStartIndex + arrayMatch.index + arrayMatch[0].length);
  const head = fileText.slice(0, listEnd).trimEnd();
  const comma = /[[,]$/.test(head) ? '' : ',';
  const item = JSON.stringify(formattedItem, null, 2).replace(/^/gm, `${courseIndent}  `);
  return `${head}${comma}\n${item}\n${courseIndent}${fileText.slice(listEnd)}`;
}

function buildFormattedItem(course, payload, driveInfo) {
  if (payload.type === 'lecture') {
    const nextId = (course.lectures && course.lectures.length > 0)
      ? Math.max(...course.lectures.map(l => l.id || 0)) + 1
      : 1;
    const weekNum = payload.week || payload.number || nextId;

    return {
      targetArrayName: 'lectures',
      formattedItem: {
        id: nextId,
        chapter: payload.chapter || `Chapter ${weekNum}`,
        title: payload.title || `Lecture ${weekNum}`,
        arabicTitle: payload.arabicTitle || `المحاضرة ${weekNum}`,
        doctor: payload.doctor || 'سلايدات موحدة للدفعة',
        doctorNote: payload.doctorNote || 'B1 • B2 • B3',
        week: weekNum,
        date: payload.date || `المحاضرة ${weekNum}`,
        fileType: payload.fileType || 'pdf',
        ...(payload.pages ? {pages: payload.pages} : {}),
        size: payload.size || 'Google Drive PDF',
        driveId: driveInfo.driveId,
        driveViewUrl: driveInfo.driveViewUrl,
        drivePreviewUrl: driveInfo.drivePreviewUrl,
        driveDownloadUrl: driveInfo.driveDownloadUrl,
        pdfUrl: driveInfo.drivePreviewUrl,
        topics: Array.isArray(payload.topics) ? payload.topics : [payload.arabicTitle || payload.title || 'محتوى المحاضرة'],
        notes: payload.notes || 'تمت إضافة السلايدات آلياً عبر واتساب المحاضرات'
      }
    };
  }

  if (payload.type === 'assignment' || payload.type === 'task') {
    const nextId = (course.assignments && course.assignments.length > 0)
      ? Math.max(...course.assignments.map(a => a.id || 0)) + 1
      : 1;
    const taskNum = payload.number || nextId;

    return {
      targetArrayName: 'assignments',
      formattedItem: {
        id: nextId,
        number: taskNum,
        title: payload.title || `Assignment ${taskNum}`,
        arabicTitle: payload.arabicTitle || `التكليف ${taskNum}`,
        ta: payload.ta || 'معيد المادة',
        deadline: payload.deadline || 'يحدد لاحقاً',
        status: payload.status || 'متاح للتسليم',
        statusType: payload.statusType || 'active',
        requirements: Array.isArray(payload.requirements) ? payload.requirements : [
          payload.notes || payload.arabicTitle || 'تفاصيل التكليف مرفقة في الملف'
        ],
        driveUrl: driveInfo.driveViewUrl,
        notes: payload.notes || 'تم استلام التكليف آلياً من واتساب'
      }
    };
  }

  const nextId = (course.sections && course.sections.length > 0)
    ? Math.max(...course.sections.map(s => s.id || 0)) + 1
    : 1;
  const secNum = payload.number || payload.week || nextId;

  return {
    targetArrayName: 'sections',
    formattedItem: {
      id: nextId,
      title: payload.title || `Section ${secNum} - Practical Work`,
      arabicTitle: payload.arabicTitle || `السكشن ${secNum} العملي`,
      ta: payload.ta || 'معيد السكشن',
      week: secNum,
      date: payload.date || `السكشن ${secNum}`,
      fileType: payload.fileType || 'pdf',
      size: payload.size || 'Google Drive',
      driveId: driveInfo.driveId,
      driveViewUrl: driveInfo.driveViewUrl,
      drivePreviewUrl: driveInfo.drivePreviewUrl,
      driveDownloadUrl: driveInfo.driveDownloadUrl,
      sheetUrl: driveInfo.driveViewUrl,
      topics: Array.isArray(payload.topics) ? payload.topics : [payload.arabicTitle || payload.title || 'تطبيقات وتمارين عملية'],
      notes: payload.notes || `شيت وسلايدات السكشن - من إعداد ${payload.ta || 'معيد المادة'}`
    }
  };
}

function main() {
  const isDryRun = process.argv.includes('--dry-run');
  let payload;
  let validated;
  try {
    payload = loadPayload();
    validated = validatePayload(payload);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }

  console.log('=== Add Material Automation ===');
  console.log(`Course ID : ${validated.courseId}`);
  console.log(`Type      : ${validated.type}`);
  console.log(`TA/Doctor : ${payload.ta || payload.doctor || 'N/A'}`);
  console.log(`Title     : ${payload.arabicTitle || payload.title}`);

  global.window = {};
  delete require.cache[require.resolve(COURSES_DATA_PATH)];
  require(COURSES_DATA_PATH);
  const courses = global.window.COURSES_DATA;
  const course = courses.find(c => c.id === validated.courseId);

  if (!course) {
    console.error(`Error: Course with id '${validated.courseId}' not found.`);
    process.exit(1);
  }

  const {targetArrayName, formattedItem} = buildFormattedItem(course, payload, validated.driveInfo);
  console.log(`Generated Item for [${targetArrayName}]:`, JSON.stringify(formattedItem, null, 2));

  const fileText = fs.readFileSync(COURSES_DATA_PATH, 'utf-8');
  let updatedFileText;
  try {
    updatedFileText = insertMaterialIntoCoursesText(fileText, validated.courseId, targetArrayName, formattedItem);
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1);
  }

  if (isDryRun) {
    console.log('Dry-run completed successfully! (No file changes written)');
    return;
  }

  fs.writeFileSync(COURSES_DATA_PATH + '.bak', fileText, 'utf-8');
  fs.writeFileSync(COURSES_DATA_PATH, updatedFileText, 'utf-8');

  console.log('File updated. Running canonical data validation (tools/check-data.cjs)...');

  try {
    execFileSync(process.execPath, [path.resolve(__dirname, 'check-data.cjs')], {stdio: 'inherit'});
    if (fs.existsSync(COURSES_DATA_PATH + '.bak')) {
      fs.unlinkSync(COURSES_DATA_PATH + '.bak');
    }
    console.log('\n SUCCESS: Material added and portal data validated!');
  } catch (_) {
    console.error('\n Validation failed! Restoring backup...');
    if (fs.existsSync(COURSES_DATA_PATH + '.bak')) {
      fs.copyFileSync(COURSES_DATA_PATH + '.bak', COURSES_DATA_PATH);
      fs.unlinkSync(COURSES_DATA_PATH + '.bak');
    }
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = {
  ALLOWED_TYPES,
  ALLOWED_HOSTS,
  escapeRegExp,
  validateUrl,
  normalizeDriveUrls,
  validatePayload,
  insertMaterialIntoCoursesText,
  buildFormattedItem
};
