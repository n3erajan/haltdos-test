# WAF-081 — TLS fingerprinting (JA3 / JA4)

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA)

## What was done
- Searched SSL Management and listener settings for JA3/JA4 TLS-fingerprint controls: none found.
- The fingerprinting engine present is **Client Fingerprinting** (browser/device fingerprint + token
  validation — see WAF-075/076) with fingerprint expiry/ephemeral device identity settings, plus
  client-certificate fingerprint forwarding headers under SSL Management.

## Evidence
- WAF-075_fingerprint_setup.png — Client Fingerprinting page

## Expected vs actual
- Expected: JA3/JA4 client-TLS fingerprint checks.
- Actual: Not exposed as a distinct feature in this build (8.20.04). TLS-level fingerprinting appears
  absent; device fingerprinting is delivered via the bot/fingerprint engine instead. → PP (related
  feature exists; JA3/JA4-specific not found).

## Status: PP
