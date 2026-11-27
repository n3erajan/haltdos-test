# WAF-030 / WAF-031 — Form Rule: request validation (positive model) + field validation
- Date/time: 2026-11-27 08:51–08:55 (+0545)
- WAF profile mode used: MITIGATION (DEFAULT profile)
- Rule: AGT2-WAF030-form (ruleId 998003001), scope POST /login.php, action DROP
  - Request validation: MAX_REQ_SIZE = 5000 (Maximum Request Size)
  - Field validations: username = FIELD_TYPE STRING; password = MIN_LENGTH 4
- Probes:
  - Valid POST username=admin&password=password → 302 (passes, origin reached) ✓
  - POST with password=x (min length violation) → 403 blocked ✓
  - POST body >5 KB (request-size violation) → 403 blocked ✓
  - POST missing password field → 302 passes (field validation only evaluated when field present — note)
- Status: **P** — positive request-level and field-level validation enforced; DROP action + incident expected (see Incidents for 998003001).
- Evidence: WAF-030/ summary, WAF-030_settings.png; requests in WAF-030_request_curl.txt

- WAF-031 note: field type/length/pattern validation (FIELD_TYPE, MIN_LENGTH) enforced as above; patterns support INTEGER/STRING/EMAIL/CREDIT_CARD etc.
