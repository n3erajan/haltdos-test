# WAF-012 — DOM-based XSS visibility
- Date/time: 2026-11-27 13:13–13:17 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Requests:
  - Fragment-only: browser `GET /vulnerabilities/xss_d/#default=<script>alert(document.domain)</script>` — the fragment is client-side only; request line carries **no payload**; page loaded normally (console showed DVWA's own JS parse error "Unexpected token '%'" proving client-side processing of the fragment). No WAF incident generated (no DROP/RECORD for this navigation)
  - Query-string variant: browser `GET /vulnerabilities/xss_d/?default=<script>alert(1)</script>` → **403 block page** ("Request Blocked", Request ID 66920e4cd0f9647625fb79712cbe5661); DROP incident logged at 13:13:41
- Origin reached? fragment: yes (normal page); query: no
- Expected vs actual: Expected: fragment invisible to any server-side WAF (not a WAF control); query variant detected if signature matches. Actual: identical (fragment invisible; query blocked)
- Status: P
- Notes: Documented for the report: DOM XSS driven purely by location.hash is invisible to the WAF (client-side); any DOM sink fed from query/body data would be covered by request-phase XSS signatures.
