# WAF-125 / 126 — Upstream TLS and HTTPS inspection/decryption

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA)

## What was done
- **Upstream TLS (125)**: SSL Management exposes Upstream SSL Protocols (SSLv2…TLSv1.3 list) and
  Upstream SSL Cipher selection. Origin (DVWA) is plain HTTP in this lab, so encrypted upstream is
  not exercised (config-only verified).
- **HTTPS inspection/decryption (126)**: WAF terminates TLS (offloading) and inspects decrypted
  content. Verified: SQLi probe over **HTTPS with SNI** to the DVWA listener → 403 (blocked),
  identical to HTTP. Decrypted-stream signature enforcement works.
- Note: SQLi over HTTPS **without SNI** (default 443 endpoint → dwvanirajan listener cert) returned
  200 — indicates the default/no-SNI listener config is more permissive (environment finding, not
  the assessed listener's profile).

## Evidence
- WAF-126_https_probe.txt — HTTPS probe results
- WAF-119_tls_protocol_probe.txt (SNI cert contents)

## Status: 125 PP (config present; untested because origin is HTTP); 126 P (inspection verified on the assessed listener)
