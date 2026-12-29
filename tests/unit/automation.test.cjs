const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const {test} = require('node:test');
const vm = require('node:vm');
const material = require('../../tools/add_material_from_webhook.js');
const listener = require('../../tools/portal_local_listener.js');
const {portal, root} = require('../support/portal.cjs');

const DRIVE_ID = '1cw9D5TplznX1HGf1dWh_C_-pu3ZjrJSS';
const coursesText = fs.readFileSync(path.join(root, 'js/data/courses-data.js'), 'utf8');

function coursesIn(text) {
  const window = {};
  vm.runInNewContext(text, {window});
  return JSON.parse(JSON.stringify(window.COURSES_DATA));
}

test('only links of the known providers are accepted', () => {
  for (const link of [
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'http://drive.google.com/file/d/1234567890123456789012345/view',
    'https://evil.example.com/file/d/1234567890123456789012345/view',
    'https://drive.google.com/file/d/abc\n123',
    'ftp://drive.google.com/file.pdf'
  ]) assert.throws(() => material.validateUrl(link), /Disallowed|Invalid|control/i, link);

  const file = material.normalizeDriveUrls('', `https://drive.google.com/file/d/${DRIVE_ID}/view`);
  assert.equal(file.driveId, DRIVE_ID);
  assert.equal(file.driveViewUrl, `https://drive.google.com/file/d/${DRIVE_ID}/view`);
  const video = material.normalizeDriveUrls('', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(video.driveViewUrl, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
});

test('a message needs a real course and a known kind of material', () => {
  assert.throws(() => material.validatePayload({courseId: 'computer-architecture', type: 'script', driveId: DRIVE_ID}), /type/i);
  assert.throws(() => material.validatePayload({courseId: 'computer.*|evil', type: 'lecture', driveId: DRIVE_ID}), /courseId/i);
  assert.throws(() => material.validatePayload([]), /JSON object/);
});

test('new material is added to the end of its own course and changes nothing else', () => {
  const before = coursesIn(coursesText);
  const kinds = {lecture: 'lectures', section: 'sections', assignment: 'assignments'};
  for (const course of before) {
    for (const [type, list] of Object.entries(kinds)) {
      if (!course[list]) continue;
      const payload = {courseId: course.id, type, driveId: DRIVE_ID, arabicTitle: 'محاضرة [تجريبية], "اختبار"'};
      const {driveInfo} = material.validatePayload(payload);
      const {targetArrayName, formattedItem} = material.buildFormattedItem(course, payload, driveInfo);
      const after = coursesIn(material.insertMaterialIntoCoursesText(coursesText, course.id, targetArrayName, formattedItem));
      const changed = after.find(item => item.id === course.id)[list];
      assert.deepEqual(changed.at(-1), formattedItem, `${course.id}.${list}`);
      assert.ok(course[list].every(item => item.id !== formattedItem.id), 'the new id must not be in use');
      changed.pop();
      assert.deepEqual(after, before, `${course.id}.${list}`);
    }
  }
});

test('the id of a new lecture never belongs to a study page of another lecture', () => {
  const {window, load} = portal();
  load('js/data/study-modules.js');
  for (const course of window.COURSES_DATA) {
    const {formattedItem} = material.buildFormattedItem(course, {type: 'lecture'}, {});
    const taken = window.PortalStudyModules.filter(lesson => lesson.courseId === course.id && lesson.type === 'lecture');
    assert.ok(taken.every(lesson => lesson.id !== formattedItem.id), `${course.id} lecture ${formattedItem.id}`);
  }
});

test('material for a list that the course does not have is refused', () => {
  const text = `const COURSES_DATA = [
  {
    "id": "course-a",
    "lectures": []
  },
  {
    "id": "course-b",
    "assignments": []
  }
];
window.COURSES_DATA = COURSES_DATA;`;
  assert.throws(() => material.insertMaterialIntoCoursesText(text, 'course-a', 'assignments', {id: 1}), /within course 'course-a'/);
  const [first, second] = coursesIn(material.insertMaterialIntoCoursesText(text, 'course-a', 'lectures', {id: 1}));
  assert.deepEqual(first.lectures, [{id: 1}]);
  assert.deepEqual(second.assignments, []);
});

function request(port, {headers = {}, body = '{}', method = 'POST', route = '/update-portal'}) {
  return new Promise((resolve, reject) => {
    const outgoing = http.request({hostname: '127.0.0.1', port, method, path: route, headers}, response => {
      response.resume();
      response.on('end', () => resolve(response));
    });
    outgoing.on('error', reject);
    outgoing.end(body);
  });
}

test('the local listener answers this computer only, with the right token and a small message', async t => {
  const token = 'super-secret-listener-token';
  let received = null;
  const server = listener.createListenerServer({
    token,
    runUpdater: file => {
      received = fs.readFileSync(file, 'utf8');
      return 'OK';
    }
  });
  t.after(() => new Promise(resolve => server.close(resolve)));
  await new Promise(resolve => server.listen(0, listener.BIND_HOST, resolve));
  const {port, address} = server.address();
  assert.equal(address, '127.0.0.1');

  const send = options => request(port, options);
  const withToken = {'x-portal-listener-token': token};
  const refused = await send({});
  assert.equal(refused.statusCode, 401);
  assert.equal(refused.headers['access-control-allow-origin'], undefined, 'web pages must not be able to call it');
  assert.equal((await send({headers: {'x-portal-listener-token': 'wrong'}})).statusCode, 401);
  assert.equal((await send({headers: withToken, route: '/other'})).statusCode, 404);
  assert.equal((await send({headers: withToken, method: 'GET', body: ''})).statusCode, 404);
  assert.equal((await send({headers: withToken, body: 'a'.repeat(listener.MAX_BODY_BYTES + 1)})).statusCode, 413);
  assert.equal(received, null);

  const body = JSON.stringify({courseId: 'data-structure', type: 'section'});
  assert.equal((await send({headers: {Authorization: `Bearer ${token}`}, body})).statusCode, 200);
  assert.equal(received, body);
});

test('the local listener refuses to work without a token', async t => {
  const server = listener.createListenerServer({token: ' '});
  t.after(() => new Promise(resolve => server.close(resolve)));
  await new Promise(resolve => server.listen(0, listener.BIND_HOST, resolve));
  assert.equal((await request(server.address().port, {})).statusCode, 503);
});
