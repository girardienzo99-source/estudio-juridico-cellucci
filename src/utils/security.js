/**
 * Frontend Security & Input Hardening Utilities
 * Defends against XSS/HTML injection, Unicode bidirectional spoofing,
 * open-redirect tampering, and reverse tabnabbing.
 */

const CONTROL_AND_BIDI_REGEX =
  /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200F\u2028-\u202F\u2060-\u206F\uFEFF]/g;

const HTML_TAG_REGEX = /<\/?[a-z][^>]*>/gi;
const DANGEROUS_TOKENS_REGEX = /[<>`]/g;

const DANGEROUS_PROTOCOLS_REGEX =
  /(?:j\s*a\s*v\s*a\s*s\s*c\s*r\s*i\s*p\s*t|v\s*b\s*s\s*c\s*r\s*i\s*p\s*t|d\s*a\s*t\s*a)\s*:/gi;

const ALLOWED_EXTERNAL_HOSTS = new Set(['wa.me', 'www.instagram.com', 'instagram.com']);

/**
 * Sanitizes free-text user input while preserving natural Spanish characters and punctuation.
 */
export function sanitizeUserText(raw, maxLength = 200) {
  if (typeof raw !== 'string') return '';

  return raw
    .replace(CONTROL_AND_BIDI_REGEX, '')
    .replace(HTML_TAG_REGEX, '')
    .replace(DANGEROUS_TOKENS_REGEX, '')
    .replace(DANGEROUS_PROTOCOLS_REGEX, '')
    .replace(/\r\n?/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .slice(0, maxLength);
}

/**
 * Enforces strict allowlist membership for practice areas so tampered DOM values cannot inject arbitrary text.
 */
export function validateAllowedOption(value, allowedOptions) {
  if (!Array.isArray(allowedOptions) || allowedOptions.length === 0) return '';
  return allowedOptions.includes(value) ? value : allowedOptions[0];
}

/**
 * Constructs a strictly validated HTTPS WhatsApp URL using native URL & URLSearchParams encoding.
 */
export function buildSecureWhatsAppUrl(phoneDigits, messageLines) {
  const cleanDigits = String(phoneDigits || '').replace(/\D/g, '');
  if (!/^[1-9][0-9]{9,14}$/.test(cleanDigits)) {
    throw new Error('Invalid destination phone configuration');
  }

  const safeText = Array.isArray(messageLines)
    ? messageLines.filter(Boolean).join('\n').slice(0, 1000)
    : sanitizeUserText(String(messageLines || ''), 1000);

  const target = new URL(`https://wa.me/${cleanDigits}`);
  target.searchParams.set('text', safeText);
  return target.toString();
}

/**
 * Opens an external URL safely only if it uses HTTPS and belongs to our explicit hostname allowlist.
 */
export function openSafeExternalUrl(urlString) {
  try {
    const parsed = new URL(urlString);
    if (parsed.protocol !== 'https:' || !ALLOWED_EXTERNAL_HOSTS.has(parsed.hostname)) {
      return false;
    }
    const newWin = window.open(parsed.toString(), '_blank', 'noopener,noreferrer');
    if (newWin) {
      newWin.opener = null;
    }
    return true;
  } catch {
    return false;
  }
}
