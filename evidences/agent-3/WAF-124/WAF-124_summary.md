# WAF-124 — HTTP to HTTPS redirect (KB 1001 / 1020)

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA)

## What was done
- Probe: `GET http://10.254.252.31/login.php` → **200** (DVWA served, no 3xx redirect; redirect_url empty).
- No default auto-redirect configured on the listener. A redirect would need a Redirection Rule
  (covered under Agent 2 WAF-068 scope) or platform-level scheme enforcement.

## Evidence
- WAF-124_redirect_probe.txt — probe result

## Expected vs actual
- Expected: HTTP requests redirected to HTTPS when configured.
- Actual: feature not active by default on this listener; no dedicated HTTPS-enforcement control found
  in the listener settings (redirect via Redirection Rule). → PP (mechanism exists elsewhere; not
  demonstrated on this listener).

## Status: PP
