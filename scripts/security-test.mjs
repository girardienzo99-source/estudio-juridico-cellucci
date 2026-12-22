import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {
  buildSecureWhatsAppUrl,
  openSafeExternalUrl,
  sanitizeUserText,
  validateAllowedOption
} from '../src/utils/security.js';
import {
  EDITORIAL_POSTS,
  FIRM_INFO,
  HERO_SCENES,
  PRACTICE_AREAS,
  TRUST_STRIP
} from '../src/data/firmData.js';

let checksPassed = 0;
function pass(label) {
  checksPassed += 1;
  console.log(`  [PASS] ${label}`);
}

console.log('=== SECURITY & FULL PROGRAM INTEGRITY TEST SUITE ===');

// 1. HTML / XSS Tag & Event Handler Neutralization
{
  const vectors = [
    '<script>alert(1)</script>',
    '<img src=x onerror=alert(document.domain)>',
    '<svg/onload=fetch("https://evil.tld")>',
    '<<script>alert(1)//<</script>',
    '`${alert(1)}`'
  ];
  for (const v of vectors) {
    const out = sanitizeUserText(v, 200);
    assert.equal(out.includes('<'), false, `Vector leaked <: ${v}`);
    assert.equal(out.includes('>'), false, `Vector leaked >: ${v}`);
    assert.equal(out.includes('`'), false, `Vector leaked backtick: ${v}`);
  }
  pass('XSS / HTML tag & template-literal vectors neutralized');
}

// 2. Obfuscated Protocol Injection (javascript:, tab/newline split, data:, vbscript:)
{
  const protoVectors = [
    'javascript:alert(1)',
    'JaVaScRiPt : alert(1)',
    'java\tscript:evil()',
    'java\nscript:evil()',
    'vbscript:msgbox(1)',
    'data:text/html,<script>alert(1)</script>'
  ];
  for (const pv of protoVectors) {
    const out = sanitizeUserText(pv, 200);
    assert.equal(/j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i.test(out), false);
    assert.equal(/v\s*b\s*s\s*c\s*r\s*i\s*p\s*t\s*:/i.test(out), false);
    assert.equal(/d\s*a\s*t\s*a\s*:/i.test(out), false);
  }
  pass('Obfuscated protocol injections (javascript/vbscript/data) neutralized');
}

// 3. Unicode Right-to-Left Override, Zero-Width & Control Characters
{
  const spoofing = '\u0000\u0007\u001F\u200B\u202E\u2066\uFEFF Dra. Cellucci';
  const out = sanitizeUserText(spoofing, 100);
  assert.equal(out.trim(), 'Dra. Cellucci');
  pass('Unicode Bidi spoofing, zero-width, and ASCII control chars stripped');
}

// 4. Fuzzing Non-String & Oversized Buffer Payloads
{
  assert.equal(sanitizeUserText(null, 80), '');
  assert.equal(sanitizeUserText(undefined, 80), '');
  assert.equal(sanitizeUserText(12345, 80), '');
  assert.equal(sanitizeUserText({ hack: true }, 80), '');
  assert.equal(sanitizeUserText(['a'], 80), '');
  assert.equal(sanitizeUserText('X'.repeat(20000), 80).length, 80);
  assert.equal(sanitizeUserText('Y'.repeat(20000), 500).length, 500);
  pass('Type fuzzing & 20,000-char buffer overflow caps enforced');
}

// 5. Allowlist Enforcement Against DOM Tampering
{
  const allowed = PRACTICE_AREAS.map((a) => a.title);
  for (const valid of allowed) {
    assert.equal(validateAllowedOption(valid, allowed), valid);
  }
  assert.equal(validateAllowedOption('INJECTED_AREA', allowed), allowed[0]);
  assert.equal(validateAllowedOption('', allowed), allowed[0]);
  assert.equal(validateAllowedOption(null, allowed), allowed[0]);
  assert.equal(validateAllowedOption('test', []), '');
  pass('Practice area allowlist resists DOM tampering');
}

// 6. WhatsApp URL Builder & Anti-Open-Redirect Validation
{
  const waUrl = buildSecureWhatsAppUrl(FIRM_INFO.phoneRaw, [
    'Hola Dra. Elsa G. Cellucci',
    '• Especialidad: Derecho Penal'
  ]);
  const parsed = new URL(waUrl);
  assert.equal(parsed.protocol, 'https:');
  assert.equal(parsed.hostname, 'wa.me');
  assert.equal(parsed.pathname, '/5493585623377');
  assert.ok(parsed.searchParams.get('text').includes('Derecho Penal'));

  assert.throws(() => buildSecureWhatsAppUrl('javascript:123', ['x']));
  assert.throws(() => buildSecureWhatsAppUrl('123', ['x']));
  assert.throws(() => buildSecureWhatsAppUrl('', ['x']));
  pass('WhatsApp URL builder enforces strict digit format & RFC URL encoding');
}

// 7. External Hostname Allowlist & Subdomain-Spoofing Guard
{
  assert.equal(openSafeExternalUrl('http://wa.me/5493585623377'), false);
  assert.equal(openSafeExternalUrl('javascript:alert(1)'), false);
  assert.equal(openSafeExternalUrl('https://wa.me.attacker.com/5493585623377'), false);
  assert.equal(openSafeExternalUrl('https://fake-instagram.com/abogonline'), false);
  assert.equal(openSafeExternalUrl('file:///etc/passwd'), false);
  pass('External URL launcher blocks HTTP, javascript:, and spoofed domains');
}

// 8. Static Source Code Security Scan (src/)
{
  function listSourceFiles(dir) {
    const entries = fs.readdirSync(dir, { withFileTypes: true });
    let files = [];
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) files = files.concat(listSourceFiles(full));
      else if (/\.(js|jsx|ts|tsx)$/.test(entry.name)) files.push(full);
    }
    return files;
  }

  const srcFiles = listSourceFiles(path.resolve('src'));
  assert.ok(srcFiles.length >= 8, 'Expected all React modules in src/');

  for (const file of srcFiles) {
    const code = fs.readFileSync(file, 'utf8');
    const rel = path.relative(process.cwd(), file);
    assert.equal(/dangerouslySetInnerHTML/.test(code), false, `Unsafe sink in ${rel}`);
    assert.equal(/\beval\s*\(/.test(code), false, `eval() forbidden in ${rel}`);
    assert.equal(/\bnew\s+Function\s*\(/.test(code), false, `new Function forbidden in ${rel}`);
    assert.equal(/\.innerHTML\s*=/.test(code), false, `innerHTML assignment forbidden in ${rel}`);
    assert.equal(/document\.write\s*\(/.test(code), false, `document.write forbidden in ${rel}`);

    // Every target="_blank" must have rel="noopener noreferrer" in the same anchor tag
    const blankAnchors = [...code.matchAll(/<a\b[^>]*target=["']_blank["'][^>]*>/g)];
    for (const anchor of blankAnchors) {
      assert.ok(
        /rel=["']noopener noreferrer["']/.test(anchor[0]),
        `Missing rel="noopener noreferrer" in ${rel}: ${anchor[0]}`
      );
    }
  }
  pass(`Static security scan clean across ${srcFiles.length} source files (0 unsafe sinks, 100% noopener)`);
}

// 9. Program Data & Physical Image Asset Integrity
{
  assert.equal(HERO_SCENES.length, 3, 'Must have 3 Hero scenes');
  assert.equal(PRACTICE_AREAS.length, 7, 'Must have 7 Practice areas');
  assert.equal(EDITORIAL_POSTS.length, 4, 'Must have 4 Editorial analyses');
  assert.equal(TRUST_STRIP.length, 4, 'Must have 4 Trust strip credentials');

  const referencedImages = new Set([
    FIRM_INFO.portraitImage,
    ...HERO_SCENES.map((s) => s.image),
    ...PRACTICE_AREAS.map((a) => a.image)
  ]);

  for (const imgRel of referencedImages) {
    const diskPath = path.resolve('public', imgRel.replace(/^\//, ''));
    assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${imgRel}`);
    const size = fs.statSync(diskPath).size;
    assert.ok(size > 50_000, `Image asset suspiciously small (${size}B): ${imgRel}`);
  }
  pass(`All ${referencedImages.size} photographic assets verified on disk (>50KB each)`);
}

// 10. vercel.json OWASP Security Headers Configuration Audit
{
  const vercelCfg = JSON.parse(fs.readFileSync(path.resolve('vercel.json'), 'utf8'));
  const rootHeaderBlock = vercelCfg.headers.find((h) => h.source === '/(.*)');
  assert.ok(rootHeaderBlock, 'Missing global /(.*) header rule in vercel.json');
  const headerMap = Object.fromEntries(rootHeaderBlock.headers.map((h) => [h.key, h.value]));

  const requiredHeaders = [
    'Content-Security-Policy',
    'Strict-Transport-Security',
    'X-Content-Type-Options',
    'X-Frame-Options',
    'Referrer-Policy',
    'Permissions-Policy',
    'Cross-Origin-Opener-Policy',
    'Cross-Origin-Resource-Policy',
    'X-Permitted-Cross-Domain-Policies'
  ];
  for (const key of requiredHeaders) {
    assert.ok(headerMap[key], `Missing security header in vercel.json: ${key}`);
  }
  assert.ok(headerMap['Content-Security-Policy'].includes("script-src 'self'"));
  assert.ok(headerMap['Content-Security-Policy'].includes("frame-ancestors 'none'"));
  assert.ok(headerMap['Content-Security-Policy'].includes("object-src 'none'"));
  pass('vercel.json enforces all 9 OWASP & strict CSP directives');
}

// 11. Production Build Bundle Audit (dist/)
{
  const distDir = path.resolve('dist');
  assert.ok(fs.existsSync(distDir), 'dist/ directory must exist (run npm run build first)');
  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');

  const scriptTags = [...indexHtml.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(scriptTags.length > 0, 'dist/index.html must contain module entry script');
  for (const match of scriptTags) {
    assert.equal(match[1].trim(), '', 'Inline <script> forbidden by strict CSP');
  }

  const assetsDir = path.join(distDir, 'assets');
  const assetFiles = fs.readdirSync(assetsDir);
  const mapFiles = assetFiles.filter((f) => f.endsWith('.map'));
  assert.equal(mapFiles.length, 0, 'Production build must not expose .map sourcemaps');
  assert.ok(assetFiles.some((f) => f.endsWith('.js')), 'JS bundle missing in dist/assets');
  assert.ok(assetFiles.some((f) => f.endsWith('.css')), 'CSS bundle missing in dist/assets');
  pass('Production dist/ bundle verified (0 sourcemaps, 0 inline scripts, valid assets)');
}

console.log(`\n✓ ALL ${checksPassed} SECURITY & PROGRAM INTEGRITY SUITES PASSED.`);
