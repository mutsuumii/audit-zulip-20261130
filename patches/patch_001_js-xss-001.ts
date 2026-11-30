# DOM XSS via innerHTML
# CWE-79 | Severity: HIGH
# File: web/src/message_store.ts line 1015

**Risk:** Setting innerHTML with user data allows script injection in other users' browsers.

**Fix:** Use textContent. If HTML is needed, sanitize with DOMPurify.sanitize() first.
