import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {
  buildSecureWhatsAppUrl,
  openSafeExternalUrl,
  sanitizeUserText,
  validateAllowedOption
} from '../src/utils/security.js';

// 1. HTML / XSS Tag & Script Protocol Neutralization
const maliciousPayload =
  '<img src=x onerror=alert(1)><script>fetch("https://evil.tld")</script>javascript:alert(document.cookie)\u202EConsulta';
const cleaned = sanitizeUserText(maliciousPayload, 120);
assert.equal(cleaned.includes('<'), false, 'Angle bracket < must be stripped');
assert.equal(cleaned.includes('>'), false, 'Angle bracket > must be stripped');
assert.equal(/javascript\s*:/i.test(cleaned), false, 'javascript: protocol must be stripped');
assert.equal(cleaned.includes('\u202E'), false, 'Unicode Bidi override must be stripped');

// 2. Strict Length Cap Enforcement
const oversized = 'A'.repeat(5000);
assert.equal(sanitizeUserText(oversized, 80).length, 80, 'Must enforce hard maxLength');

// 3. Strict Allowlist Validation against DOM Tampering
const allowed = ['Derecho Penal', 'Derecho Civil', 'Investigación Criminal'];
assert.equal(validateAllowedOption('Derecho Civil', allowed), 'Derecho Civil');
assert.equal(
  validateAllowedOption('<script>injected</script>', allowed),
  'Derecho Penal',
  'Tampered option must fall back to safe default'
);

// 4. WhatsApp Destination Integrity & Encoding
const waUrl = buildSecureWhatsAppUrl('5493585623377', ['Hola Dra. Cellucci', 'Consulta urgente']);
assert.ok(waUrl.startsWith('https://wa.me/5493585623377?text='));
assert.throws(
  () => buildSecureWhatsAppUrl('javascript:123', ['test']),
  /Invalid destination phone/
);

// 5. External Hostname Allowlist Guard
assert.equal(openSafeExternalUrl('http://wa.me/5493585623377'), false, 'Must reject plain HTTP');
assert.equal(
  openSafeExternalUrl('https://attacker-phishing.example.com'),
  false,
  'Must reject non-allowlisted domains'
);

// 6. Production Bundle Integrity (No Sourcemaps & CSP-Safe External Scripts Only)
const distDir = path.resolve('dist');
if (fs.existsSync(distDir)) {
  const indexHtml = fs.readFileSync(path.join(distDir, 'index.html'), 'utf8');
  const scriptTags = [...indexHtml.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)];
  assert.ok(scriptTags.length > 0, 'dist/index.html must contain module entry script');
  for (const match of scriptTags) {
    assert.equal(
      match[1].trim(),
      '',
      'Inline executable <script> bodies are forbidden under strict script-src self CSP'
    );
  }

  const assetsDir = path.join(distDir, 'assets');
  if (fs.existsSync(assetsDir)) {
    const mapFiles = fs.readdirSync(assetsDir).filter((f) => f.endsWith('.map'));
    assert.equal(mapFiles.length, 0, 'Production build must not expose .map sourcemaps');
  }
}

console.log('✓ All 6 security verification checks passed.');
