const assert = require('node:assert/strict');
const {test} = require('node:test');
const crypto = require('node:crypto');
const fs = require('node:fs');
const http = require('node:http');
const os = require('node:os');
const path = require('node:path');
const vm = require('node:vm');

const {packageSite, runtime, EXCLUDED_RUNTIME_FILES} = require('../tools/package-site.cjs');
const webhook = require('../tools/add_material_from_webhook.js');
const listener = require('../tools/portal_local_listener.js');

const root = path.resolve(__dirname, '..');

function withPackagedOutput(fn) {
  const tmpParent = fs.mkdtempSync(path.join(os.tmpdir(), 'portal-policy-dist-'));
  const distDir = path.join(tmpParent, 'dist');
  try {
    packageSite({outputDir: distDir});
    return fn(distDir);
  } finally {
    fs.rmSync(tmpParent, {recursive: true, force: true});
  }
}

function resolveVercelHeaders(pathname) {
  const vercel = JSON.parse(fs.readFileSync(path.join(root, 'vercel.json'), 'utf8'));
  const resolved = {};
  for (const rule of vercel.headers || []) {
    const pattern = new RegExp('^' + rule.source + '$');
    if (pattern.test(pathname)) {
      for (const header of rule.headers || []) {
        resolved[header.key.toLowerCase()] = header.value;
      }
    }
  }
  return resolved;
}

function getScriptSrc(csp) {
  const directive = String(csp || '').split(';').map(part => part.trim()).find(part => part.startsWith('script-src '));
  return directive || '';
}

function getFrameSrc(csp) {
  const directive = String(csp || '').split(';').map(part => part.trim()).find(part => part.startsWith('frame-src '));
  return directive || '';
}

function extractInlineScriptHashes(html) {
  const hashes = [];
  const normalized = html.replace(/\r\n/g, '\n');
  for (const match of normalized.matchAll(/<script(?![^>]*\bsrc=)(?![^>]*type=['"]application\/json['"])[^>]*>([\s\S]*?)<\/script>/gi)) {
    const digest = crypto.createHash('sha256').update(match[1], 'utf8').digest('base64');
    hashes.push(`'sha256-${digest}'`);
  }
  return hashes;
}

function httpRequest(port, options, body = '') {
  return new Promise((resolve, reject) => {
    const req = http.request({
      hostname: '127.0.0.1',
      port,
      method: options.method || 'POST',
      path: options.path || '/update-portal',
      headers: options.headers || {}
    }, res => {
      let data = '';
      res.on('data', chunk => { data += chunk; });
      res.on('end', () => resolve({statusCode: res.statusCode, headers: res.headers, body: data}));
    });
    req.on('error', reject);
    if (body) req.write(body);
    req.end();
  });
}

test('vercel.json enforces security headers, cache policy, and strict hash-scoped CSP on core routes', () => {
  withPackagedOutput(distDir => {
    const coreHashRoutes = ['/index.html', '/subject.html'];
    for (const route of coreHashRoutes) {
      const headers = resolveVercelHeaders(route);
      assert.equal(headers['x-content-type-options'], 'nosniff', route);
      assert.equal(headers['x-frame-options'], 'SAMEORIGIN', route);
      assert.equal(headers['referrer-policy'], 'strict-origin-when-cross-origin', route);
      assert.ok(headers['permissions-policy'] && headers['permissions-policy'].includes('camera=()'), route);
      assert.equal(headers['cache-control'], 'public, max-age=0, must-revalidate', route);

      const scriptSrc = getScriptSrc(headers['content-security-policy']);
      assert.ok(scriptSrc.includes("'self'"), `${route} must allow self scripts`);
      assert.equal(scriptSrc.includes("'unsafe-inline'"), false, `${route} must never allow unsafe-inline in script-src`);
      assert.equal(scriptSrc.includes("'unsafe-eval'"), false, `${route} must never allow unsafe-eval in script-src`);

      const distHtml = fs.readFileSync(path.join(distDir, route.slice(1)), 'utf8');
      const inlineHashes = extractInlineScriptHashes(distHtml);
      assert.equal(inlineHashes.length, 2, `${route} should keep only the 2 preserved boot/analytics inline snippets`);
      for (const h of inlineHashes) {
        assert.ok(scriptSrc.includes(h), `${route} CSP script-src must include exact hash ${h}`);
      }
      if (route === '/subject.html') {
        const frameSrc = getFrameSrc(headers['content-security-policy']);
        assert.ok(frameSrc.includes('https://ahm-333.github.io'), '/subject.html CSP frame-src must allow https://ahm-333.github.io');
      }
    }

    const zeroInlineCoreRoutes = [
      '/study/db/lesson.html',
      '/study/cg/index.html',
      '/education-preview/os/index.html'
    ];
    for (const route of zeroInlineCoreRoutes) {
      const headers = resolveVercelHeaders(route);
      const scriptSrc = getScriptSrc(headers['content-security-policy']);
      assert.equal(scriptSrc, "script-src 'self'", `${route} must enforce pure script-src 'self'`);
      const distHtml = fs.readFileSync(path.join(distDir, route.slice(1)), 'utf8');
      assert.deepEqual(extractInlineScriptHashes(distHtml), [], `${route} must have zero inline scripts`);
    }

    for (const legacyRoute of ['/study/arch/chapter-7.html', '/study/db/chapter-1.html', '/study/ds/lecture-2.html', '/study/cg/chapter-2.html']) {
      const headers = resolveVercelHeaders(legacyRoute);
      const scriptSrc = getScriptSrc(headers['content-security-policy']);
      assert.ok(scriptSrc.includes("'unsafe-inline'"), `${legacyRoute} retains route-scoped legacy exception`);
    }

    const assetHeaders = resolveVercelHeaders('/assets/home.abcdef123456.js');
    assert.equal(assetHeaders['cache-control'], 'public, max-age=31536000, immutable');
    assert.equal(assetHeaders['x-content-type-options'], 'nosniff');

    const unhashedRuntimeHeaders = resolveVercelHeaders('/js/courses-data.js');
    assert.equal(unhashedRuntimeHeaders['cache-control'], 'public, max-age=0, must-revalidate');
  });
});

test('add_material_from_webhook enforces URL allowlist, type allowlist, regex escaping, and course boundary guard', () => {
  for (const badUrl of [
    'javascript:alert(1)',
    'data:text/html,<script>alert(1)</script>',
    'vbscript:msgbox(1)',
    'http://drive.google.com/file/d/1234567890123456789012345/view',
    'https://evil.example.com/file/d/1234567890123456789012345/view',
    'https://drive.google.com/file/d/abc\n123',
    'ftp://drive.google.com/file.pdf'
  ]) {
    assert.throws(() => webhook.validateUrl(badUrl), /Disallowed|Invalid|control/i, `must reject ${badUrl}`);
  }

  const okDrive = webhook.normalizeDriveUrls('', 'https://drive.google.com/file/d/1cw9D5TplznX1HGf1dWh_C_-pu3ZjrJSS/view');
  assert.equal(okDrive.driveId, '1cw9D5TplznX1HGf1dWh_C_-pu3ZjrJSS');
  assert.equal(okDrive.driveViewUrl, 'https://drive.google.com/file/d/1cw9D5TplznX1HGf1dWh_C_-pu3ZjrJSS/view');

  const okYt = webhook.normalizeDriveUrls('', 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');
  assert.equal(okYt.driveViewUrl, 'https://www.youtube.com/watch?v=dQw4w9WgXcQ');

  assert.throws(
    () => webhook.validatePayload({courseId: 'computer-architecture', type: 'script', driveId: '1cw9D5TplznX1HGf1dWh_C_-pu3ZjrJSS'}),
    /type/i
  );
  assert.throws(
    () => webhook.validatePayload({courseId: 'computer.*|evil', type: 'lecture', driveId: '1cw9D5TplznX1HGf1dWh_C_-pu3ZjrJSS'}),
    /courseId/i
  );

  // Boundary guard: course-a has NO assignments array, while course-b DOES; must reject instead of bleeding into course-b.
  const fixture = [
    'const COURSES_DATA = [',
    '  {',
    '    "id": "course-a",',
    '    "lectures": [',
    '    ]',
    '  },',
    '  {',
    '    "id": "course-b",',
    '    "assignments": [',
    '    ]',
    '  }',
    '];'
  ].join('\n');

  assert.throws(
    () => webhook.insertMaterialIntoCoursesText(fixture, 'course-a', 'assignments', {id: 1}),
    /within course 'course-a'/
  );

  const inserted = webhook.insertMaterialIntoCoursesText(fixture, 'course-a', 'lectures', {id: 1, title: 'L1'});
  assert.ok(inserted.indexOf('"title": "L1"') < inserted.indexOf('"id": "course-b"'), 'item must stay inside course-a');

  const scriptSource = fs.readFileSync(path.join(root, 'tools/add_material_from_webhook.js'), 'utf8');
  assert.equal(scriptSource.includes('validate_portal.js'), false, 'must not call missing validate_portal.js');
  assert.equal(scriptSource.includes('bump-version.js'), false, 'must not mutate HTML timestamps');
  assert.ok(scriptSource.includes('check-data.cjs'), 'must validate with tools/check-data.cjs');
});

test('portal_local_listener enforces loopback binding, constant-time auth, no wildcard CORS, and 64KB cap', async () => {
  assert.equal(listener.BIND_HOST, '127.0.0.1');
  assert.equal(listener.MAX_BODY_BYTES, 64 * 1024);

  let invokedWith = null;
  const server = listener.createListenerServer({
    token: 'super-secret-listener-token',
    runUpdater: payloadPath => {
      invokedWith = fs.readFileSync(payloadPath, 'utf8');
      return 'OK';
    }
  });
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const {port} = server.address();

  try {
    const missingAuth = await httpRequest(port, {headers: {'Content-Type': 'application/json'}}, '{}');
    assert.equal(missingAuth.statusCode, 401);
    assert.equal(missingAuth.headers['access-control-allow-origin'], undefined, 'must not send wildcard CORS header');

    const wrongAuth = await httpRequest(port, {
      headers: {'Content-Type': 'application/json', 'x-portal-listener-token': 'wrong-token'}
    }, '{}');
    assert.equal(wrongAuth.statusCode, 401);

    const oversized = await httpRequest(port, {
      headers: {'Content-Type': 'application/json', 'x-portal-listener-token': 'super-secret-listener-token'}
    }, 'a'.repeat(65 * 1024));
    assert.equal(oversized.statusCode, 413);
    assert.equal(invokedWith, null);

    const validBody = JSON.stringify({courseId: 'data-structure', type: 'section'});
    const ok = await httpRequest(port, {
      headers: {'Content-Type': 'application/json', Authorization: 'Bearer super-secret-listener-token'}
    }, validBody);
    assert.equal(ok.statusCode, 200);
    assert.equal(invokedWith, validBody);
  } finally {
    await new Promise(resolve => server.close(resolve));
  }

  const listenerSrc = fs.readFileSync(path.join(root, 'tools/portal_local_listener.js'), 'utf8');
  assert.equal(listenerSrc.includes('execSync('), false, 'must not use shell-interpolated execSync');
  assert.ok(listenerSrc.includes('execFileSync'), 'must use execFileSync');
});

test('workflow and automation manifests contain no hardcoded secrets and pin actions by full SHA', () => {
  const workflow = fs.readFileSync(path.join(root, '.github/workflows/whatsapp-portal-sync.yml'), 'utf8');
  const usesMatches = [...workflow.matchAll(/uses:\s*([^\s#]+)/g)].map(m => m[1]);
  assert.ok(usesMatches.length >= 2, 'workflow must declare actions');
  for (const ref of usesMatches) {
    assert.match(ref, /@[0-9a-f]{40}$/, `action ${ref} must be pinned by full 40-char SHA`);
  }
  assert.match(workflow, /node-version:\s*24/);
  assert.match(workflow, /gh pr create/);
  assert.match(workflow, /npm run build/);
  assert.match(workflow, /npm run validate/);
  assert.match(workflow, /npm run check/);

  for (const rel of [
    'automation/docker-compose.yml',
    'automation/scan_qr.html',
    'automation/n8n/whatsapp_to_drive_and_portal.json'
  ]) {
    const text = fs.readFileSync(path.join(root, rel), 'utf8');
    assert.equal(text.includes('portal_secret_key_2026'), false, `${rel} must not contain hardcoded portal_secret_key_2026`);
    assert.equal(text.includes('evolution_secret'), false, `${rel} must not contain hardcoded evolution_secret`);
  }
  const scanQr = fs.readFileSync(path.join(root, 'automation/scan_qr.html'), 'utf8');
  assert.equal(scanQr.includes('/_vercel/insights/script.js'), false, 'scan_qr.html must not load Vercel insights');
});

test('packager excludes dead assets, bundles db-lesson depth-invariantly, minifies standalone JS, and normalizes LF', () => {
  withPackagedOutput(distDir => {
    for (const dead of [
      'js/vendor/three/three.core.js',
      'js/vendor/three/three.module.js',
      'css/tailwind-input.css',
      'css/rift-intro.css',
      'css/enhancements.css',
      'js/rift-intro.js',
      'js/a1-cursor.js'
    ]) {
      assert.equal(EXCLUDED_RUNTIME_FILES.has(dead), true, `${dead} must be excluded`);
      assert.equal(runtime(dead), false, `runtime(${dead}) must be false`);
      assert.equal(fs.existsSync(path.join(distDir, dead)), false, `dist/${dead} must not exist`);
    }

    const dbLessonHtml = fs.readFileSync(path.join(distDir, 'study/db/lesson.html'), 'utf8');
    assert.equal(dbLessonHtml.includes('\r\n'), false, 'dist/study/db/lesson.html must use LF line endings');
    const deferScripts = [...dbLessonHtml.matchAll(/<script defer src="([^"]+)"><\/script>/g)].map(m => m[1]);
    assert.equal(deferScripts.length, 1, 'db-lesson must have 1 deferred JS bundle');
    assert.match(deferScripts[0], /^\.\.\/\.\.\/assets\/db-lesson\.[0-9a-f]{12}\.js$/);
    assert.ok(fs.existsSync(path.join(distDir, deferScripts[0].replace(/^\.\.\/\.\.\//, ''))));

    const cssLinks = [...dbLessonHtml.matchAll(/<link rel="stylesheet" href="([^"]+)">/g)].map(m => m[1]);
    assert.ok(cssLinks.some(href => /^\.\.\/\.\.\/css\/fonts\//.test(href)), 'font stylesheets stay external');
    const nonFontLinks = cssLinks.filter(href => !/^\.\.\/\.\.\/css\/fonts\//.test(href));
    assert.equal(nonFontLinks.length, 1, 'db-lesson must have 1 bundled CSS file');
    assert.match(nonFontLinks[0], /^\.\.\/\.\.\/assets\/db-lesson\.[0-9a-f]{12}\.css$/);
    assert.ok(fs.existsSync(path.join(distDir, nonFontLinks[0].replace(/^\.\.\/\.\.\//, ''))));

    // Verify minified lazy/standalone JS preserves global exports and all 19 OS units.
    const explanationsScope = {window: {}};
    vm.runInNewContext(fs.readFileSync(path.join(distDir, 'js/lecture-explanations-data.js'), 'utf8'), explanationsScope);
    assert.ok(explanationsScope.window.LECTURE_EXPLANATIONS && Object.keys(explanationsScope.window.LECTURE_EXPLANATIONS).length > 0);

    const cg2Scope = {window: {}, document: {addEventListener() {}, querySelectorAll() { return []; }, getElementById() { return null; }}};
    vm.runInNewContext(fs.readFileSync(path.join(distDir, 'study/cg/chapter-2.js'), 'utf8'), cg2Scope);
    assert.equal(Array.isArray(cg2Scope.window.QUIZ_QUESTIONS), true);
    assert.equal(cg2Scope.window.QUIZ_QUESTIONS.length, 48);

    const catalogScope = {window: {}, module: {exports: {}}};
    vm.runInNewContext(fs.readFileSync(path.join(distDir, 'education-preview/os/course-catalog.js'), 'utf8'), catalogScope);
    const osUnits = (catalogScope.window.OSCourseCatalog || catalogScope.module.exports).units;
    assert.equal(osUnits.length, 19, 'OS course catalog must keep all 19 units');
    for (const unit of osUnits) {
      const unitScope = {window: {}, module: {exports: {}}};
      vm.runInNewContext(fs.readFileSync(path.join(distDir, 'education-preview/os', unit.file), 'utf8'), unitScope);
      const loaded = unitScope.window.OSPilotLesson || unitScope.module.exports;
      assert.equal(loaded.id, unit.id, `dist ${unit.id} (${unit.file}) must remain valid after minification`);
    }
  });
});
