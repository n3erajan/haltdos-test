# WAF-127 — OCSP stapling and session settings

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA) — SSL Management

## What was done
- Controls present and inspected:
  - SSL Session Caching = 10 (units)
  - SSL Session Timeout = 5 s
  - Enable SSL Stapling (OCSP) = unchecked
  - Verify OCSP Responses = unchecked

## Evidence
- WAF-120_ssl_page_modern.png — SSL page (session caching, timeout, stapling checkboxes)

## Expected vs actual
- Expected: OCSP stapling can be enabled and session caching sized.
- Actual: controls exist; stapling currently off (config evidence). Session caching values present.
  Live OCSP verification not exercised (no OCSP responder verified in lab). → PP

## Status: PP
