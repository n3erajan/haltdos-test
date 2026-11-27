# WAF-075 / 076 — Advanced bot protection: FINGERPRINT and Token validation (X-Bot-Token)

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA), DEFAULT profile

## What was done
- Bot Protection module exposes **Advance Bot Protection**: NONE / FINGERPRINT / TOKEN VALIDATION / ANY.
- **Client Fingerprinting** (advance > fingerprint_setup) provides:
  - Token Request URI: /__verify/token/
  - Token Name: **X-Bot-Token**; Token Rotation 86400s; Error margin 60s
  - Bot Token Location: HEADER / COOKIE / ARGS (header default)
  - Token Encryption Key selector (ADD link to Encryption Keys)
  - Fingerprint Expiry 86400s; Ephemeral Device Identity Expiry 86400s; User Session Location
- Set advancedProtection=ANY during testing (restored to NONE afterwards).

## Evidence
- WAF-075_fingerprint_setup.png — Client Fingerprinting page (token name/location/expiry)
- WAF-070_bot_protection_page_before.png — advanced protection dropdown

## Expected vs actual
- Expected: with FINGERPRINT enabled, clients receive a fingerprint challenge/setup; with TOKEN
  VALIDATION, requests without a valid X-Bot-Token are acted on per tokenAction/missingTokenAction.
- Actual: modules and parameters are fully present and configurable (P). End-to-end enforcement requires
  KL encryption key + challenge handling (mobile SDK / JS injection) not feasible from curl client; not
  demonstrated (PP).

## Status: PP
## Notes
- WAF-081 JA3/JA4 TLS fingerprinting is configured under TLS/SSL management (see WAF-081).
