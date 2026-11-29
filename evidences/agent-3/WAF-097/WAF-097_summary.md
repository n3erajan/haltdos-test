# WAF-097 — REST API: baseline and inspection

- Date/time: 2026-11-29
- New infra: Node API echo server on 10.254.252.31:8090 (AGT3-api.js), exposed via new WAF
  listener **AGT3-api** (domain api.agt3.lab; origin 127.0.0.1:8090; profile mode MITIGATION).

## What was done
1. Created listener AGT3-api via console API (clone of aayushdvwaTest; swapped name/domain/origin).
   Verified routing: `GET http://10.254.252.31/api/items` with Host api.agt3.lab → 200 (X-AGT3-API: 1,
   origin JSON). Unknown path → origin 404 JSON.
2. Baseline CRUD through the WAF:
   - GET /api/items → 200; POST /api/items (valid JSON) → 201; DELETE /api/items/2 → 204;
     PUT /api/items/1 → 405 (origin design).
3. Inspection behaviour:
   - **Malformed JSON body** (e.g. `{name:created-item}`) → WAF incident rule **999001012
     DESERIALIZATION DROPS** (BODY zone, "Expected value but found invalid token…") → WAF returned
     400 with reference id; incident logged under **Server = AGT3-api** (source 10.254.252.151).
   - Classic SQLi in query string (`/api/items?id=1' OR '1'='1`) → **200, no incident**.
   - XSS in query string (`?q=<script>alert(1)</script>`) → **200, no incident**.
   - SQLi / XSS inside JSON body (`{"name":"x' OR 1=1 --"}`, `{"name":"<script>…"}`) → **201, no incident**.
   - 20 KB JSON body → 201 (below limits); wrong Content-Type text/html for JSON → 201.
4. Side-by-side control: identical SQLi GET payload against the existing DVWA listener
   (dvwa.aayush-manandhar.com.np) → **403 (blocked)**.

## Evidence
- WAF-097_add_listener_api.png — Add Listener config (API)
- WAF-097_get_items.txt, post_valid_item.txt (201), post_sqli.txt (201), post_xss.txt (201),
  post_big.txt (201), post_wrongct.txt (201), sqli_get.txt (200), xss_get.txt (200),
  sqli_post.txt (400 malformed-JSON control), put_item.txt, delete_item.txt, payload_*.json
- Incident screenshot/dump: rule 999001012 (deserialization) fired on malformed JSON; server=AGT3-api

## Expected vs actual
- Expected: API endpoints proxied + inspected; attack payloads in API traffic generate incidents/blocks.
- Actual: baseline proxying P; incidents are logged for API traffic P; malformed-JSON enforcement P.
  **Classic SQLi/XSS payloads (query + JSON body) are NOT flagged on the API listener while the same
  payloads are blocked on the DVWA listener (same WAF).** Likely signature matching not applied to
  the WEB_SERVICE/API listener profile in the current state → F / PP.

## Status: PP
## Notes
- Finding F-07: WEB_SERVICE/API listener enforcement gap (SQLi/XSS pass) vs WEB app listener.
- AGT3-api listener will be deleted at the end of Batch 2.
