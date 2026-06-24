// PII masking middleware — applied to all user input and AI responses before display
const ACCOUNT_RE = /\b\d{8,}\b/g;
const SSN_RE = /\b\d{3}-\d{2}-\d{4}\b|\b\d{9}\b(?!\s*%)/g;
const EMAIL_RE = /[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/g;
const PHONE_RE = /\b(?:\+?1[-.\s]?)?\(?\d{3}\)?[-.\s]\d{3}[-.\s]\d{4}\b/g;

export function maskPII(text) {
  if (typeof text !== 'string') return text;
  return text
    .replace(SSN_RE, '[SSN REDACTED]')
    .replace(ACCOUNT_RE, '[ACCT REDACTED]')
    .replace(EMAIL_RE, '[EMAIL REDACTED]')
    .replace(PHONE_RE, '[PHONE REDACTED]');
}

export function hashQuery(query) {
  // deterministic hash for audit log — not for security, just traceability
  let h = 0;
  for (let i = 0; i < query.length; i++) {
    h = ((h << 5) - h + query.charCodeAt(i)) | 0;
  }
  return (h >>> 0).toString(16).toUpperCase();
}
