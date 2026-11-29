# WAF-064 — IP transparency vs reverse proxy (KB 1067)

- Date/time: 2026-11-29 · Listener AGT2-proxy (t2.agt2.lab → origin 127.0.0.1:8085)

## What was done
1. **Reverse Proxy (default REVERSE_PROXY)**: client 10.254.252.151 requested through WAF.
   Origin log (ground truth):
   - `remote=127.0.0.1` (the WAF as proxy; same-host origin) — **not** the client IP,
   - `XFF=10.254.252.151 XRI=10.254.252.151` (WAF injects real client in headers).
2. **IP Transparency (mode=IP_TRANSPARENCY)**: after switching, requests **failed (curl 000)** —
   connection did not complete (transparent mode with a loopback/same-host origin does not
   function in this topology). No origin log lines appeared. Switched back to REVERSE_PROXY
   and verified service resumed (200).

## Evidence
- WAF-064_operational_settings.png (mode control + full page)
- origin-MAIN.log excerpts (revproxy1/2: remote=127.0.0.1, XFF/XRI=client)

## Expected vs actual
- Expected: Reverse Proxy → origin sees WAF IP; IP Transparency → origin sees client IP.
- Actual: Reverse Proxy confirmed (P). IP Transparency broke connectivity on this same-host lab
  topology (could not complete; likely needs L2/TPROXY placement) → PP.

## Status: PP
## Notes
- The origin receives the true client via X-Forwarded-For/X-Real-IP in reverse-proxy mode.
