# WAF-024 — Signature status: disable, stage and restore
- Date/time: 2026-11-27 13:24–13:27 (+0545)
- WAF profile mode used: MITIGATION; rule 001001001 (SQL DROPS) status manipulated via Signatures → Update Status
- Steps (probe = `GET /vulnerabilities/sqli/?id=1' OR '1'='1&Submit=Submit`):
  1. PROD (baseline): probe → 403 block (enforced)
  2. **STAGED**: probe → HTTP 200, forwarded to origin; incident shows the match under **"Staged Rule Match Information"** (rule 001001001, content `1' OR '1'='1'`, SQL DROPS (DROP)) — reported but NOT enforced. (Incident Action EMPTY_RESPONSE / CORE RESPONSE rule 101001036 was a separate response-side event)
  3. **DISABLED**: probe → HTTP 200, passed (not evaluated); control `id=2` still returns normal content (200, 4539 B, user row)
  4. **PROD** restored (Update Status modal): probe → 403 block again
- WAF response: enforced only when PROD
- Incident: staged matches reported separately; disabled produced no rule match; prod blocked + DROP
- Expected vs actual: Expected: STAGED logged not enforced; DISABLED not evaluated; PROD enforced. Actual: identical
- Status: P
- Notes: All statuses behave as documented; changes restore (PROD). "Update Status" applies via modal (status select + Update).
