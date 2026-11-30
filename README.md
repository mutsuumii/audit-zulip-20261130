# Security audit: zulip/zulip

Date: 2026-11-30 | Auditor: [mutsuumii](https://github.com/mutsuumii)

## Summary

Found 2 issue(s): 2 high.

## Findings

### 1. [HIGH] DOM XSS via innerHTML

**CWE-79** | `web/src/message_store.ts` line 1015

Setting innerHTML with user data allows script injection in other users' browsers.

```
inert_template.innerHTML = message.content;
```

**Fix:** Use textContent. If HTML is needed, sanitize with DOMPurify.sanitize() first.
---

### 2. [HIGH] Hardcoded credentials

**CWE-798** | `zerver/tests/test_zilencer_analytics.py` line 818

Credentials hardcoded in source. Anyone with repo access can extract them.

```
api_key="magic_secret_api_key2",
```

**Fix:** Use os.environ.get('SECRET') or a secrets manager. Never commit credentials.
---
