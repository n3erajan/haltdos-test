# WAF-020 — CSRF protection (cookie-based)
- Date/time: 2026-11-27 13:20–13:27 (+0545)
- WAF profile mode used: MITIGATION; Web Policy CSRF = **Enable** (saved via GUI; API confirms `"csrfEnabled": true`, `captchaValidationExpiry: 86400`, `secureCookieExpiry: 86400`)
- Test flow:
  1. `GET /login.php` with fresh cookie jar → no CSRF cookie set by the WAF (only origin PHPSESSID/security cookies)
  2. `POST /login.php` with session cookies → 200 (passes)
  3. `POST /login.php` with **no cookie/token** → 200 (passes — not blocked)
  4. `POST` with tampered CSRF cookie → 200 (passes)
  5. State-changing `POST /vulnerabilities/xss_s/` and `POST /vulnerabilities/sqli/` without any token → 302/200 (passes)
- WAF response: no 403/none block for any tokenless POST after CSRF enabled (checked both right after save and after ~2.5 min deploy wait)
- Incident: none — no CSRF-related drop events recorded
- Origin reached? All test POSTs reached the origin
- Expected vs actual: Expected: valid submissions pass; missing/tampered/expired tokens mitigated + logged. Actual: tokenless/tampered submissions pass unblocked — protection not enforced
- Status: F
- Notes: Candidate finding — Web Policy CSRF toggle saves (API `csrfEnabled: true`) but no enforcement observed (no challenge cookie set, no token validation). Community edition; may need listener restart/redeploy — recommend retest in Batch 2 if deploy option available. Reverted CSRF toggle to Disable after test (baseline).
