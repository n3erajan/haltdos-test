# WAF-103 — User Groups: API authentication

- Date/time: 2026-11-29
- Listener: AGT3-api (api.agt3.lab)

## What was done
1. Searched the console for a "User Groups" manager (Basic/Key/JWT/HMAC schemes): no dedicated
   User Groups administration page exists in this build's menu tree (stack/system sidebars scanned,
   route probes). The closest API-auth controls are:
   - listener **Authentication (Token Authentication)** module (JWT/OAuth verification),
   - profile settings "User Groups" selector (empty list),
   - System > Security > AAA (RADIUS/TACACS only).
2. Configured Token Authentication on AGT3-api: enabled (via API; the GUI checkbox save did not
   persist enabled=true — re-set through console API), Token Location HEADER, Token Name
   Authorization, issuer http://idp.agt3.lab key source **HMAC** shared secret `agt3secret`,
   clockSkew 60, hideCredentials true.
3. Generated HS256 JWTs (valid, expired, wrong-issuer) locally; tested:
   - No token / invalid / wrong issuer / expired → origin /api/auth/me returns 401 (that endpoint
     requires the origin's own token), and /api/items returns 200 — i.e., **the WAF gate did not
     reject requests**; traffic passed through to the origin (X-AGT3-API origin header present).
   - Valid WAF JWT also passes through (401 only from origin's own check).

## Evidence
- WAF-103_token_auth_before.png / after.png — auth form state (issuer HMAC row)
- WAF-103_issuer_modal.png — issuer modal (HMAC secret)
- tokens.txt — generated JWT fixtures
- Probe statuses recorded above

## Expected vs actual
- Expected: User Groups with Basic/Key/JWT/HMAC; unauth requests rejected before origin; credentials
  hidden from origin.
- Actual: configuration surface exists for JWT/OAuth (HMAC/JWKS/PEM) and persist; **enforcement not
  observed on traffic in this session** (consistent with other module-change lag; see F-01/notes).
  Basic/Key/HMAC User Group UI not found in this build → PP.

## Status: PP
## Notes
- Restore: token auth disabled and issuer removed at cleanup.
