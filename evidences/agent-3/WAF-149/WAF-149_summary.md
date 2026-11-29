# WAF-149 — SIEM / SOAR / API integration (API token + event retrieval)

- Date/time: 2026-11-29

## What was done
1. System > Integrations > **API Tokens**: generated token `AGT3-token` (SCOPE SYSTEM, AUTHORITY
   SYSTEM, PERMISSION ADMIN) — "Token added successfully", full JWT captured from the UI row.
2. Attempted external API auth with the token against incident endpoints:
   - `GET /v1/stack/VAEN4OOVDW/adc/incidents` with `?token=`, `Authorization: Bearer`,
     `X-API-Token`, `?api_token=`, `?access_token=` → all **302** (redirect to console login).
   - Same paths under `/api/v1/` → same 302.
   - Without token → 302 (so no 401/403 distinction available on these routes).
3. Token revocation verified: delete via UI → "Token deleted successfully", row gone.
4. SIEM/SOAR downstream (Splunk/Elastic etc.) not present in lab → API path is the integration
   mechanism; not consumable here → PP.

## Evidence
- WAF-149_token_modal.png — generate-token modal
- api_incidents_token.json / api_incidents_bearer.json — 302 responses
- UI row capture containing generated token (JWT)

## Expected vs actual
- Expected: generate token → call REST API (incidents/events) → compare with UI; revoke.
- Actual: token generation + revocation work (P). External authenticated API calls not demonstrated:
  all tested routes redirect to login (302) — likely an API gateway/base-path/header detail not
  resolvable without docs; SIEM downstream absent → PP.

## Status: PP
## Notes
- The token itself is valid (JWT) but the request path for external API consumption wasn't found in
  this build; treat as integration caveat.
