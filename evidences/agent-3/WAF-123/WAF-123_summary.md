# WAF-123 — Client certificate authentication

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA) — SSL Management

## What was done
- "Client Certificate Verification" options exist: Disabled (current) / Enabled / Optional.
- Client-certificate plumbing present: Client Certificate selector, Certificate Revocation List,
  and forwarding headers (raw cert, fingerprint, issuer, subject, serial, verify, start/end dates).
- "Invalid Client Certificate Action" options include: Drop & Record Request, Record Request,
  Redirect, Terminate Connection, Temporary Blacklist Src IP, Send Custom Response, Tarpit Src IP,
  No Action (currently No Action).

## Evidence
- WAF-120_ssl_page_modern.png — client certificate section with verification selector + actions

## Expected vs actual
- Expected: mutual TLS can be enabled; invalid client certs acted upon.
- Actual: configuration surface complete (P for feature/config). Not enabled or exercised live
  (no client CA/cert material in this run) → PP overall.

## Status: PP
