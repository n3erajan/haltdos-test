# WAF-108 — API discovery with Swagger upload (positive model)

- Date/time: 2026-11-29
- Listener: AGT3-api (api.agt3.lab), origin Node API at 127.0.0.1:8090.

## What was done
1. Fetched OpenAPI spec from the origin (`GET http://10.254.252.31:8090/swagger.json` — 1028 bytes,
   openapi 3.0.0 covering /api/items CRUD + /api/auth/login + /api/auth/me).
2. On the API listener **Observability** page: `Upload File` → imported the Swagger file.
   → Discovery list populated with **8 entries**: GET/POST /api/items, GET/DELETE /api/items/{id},
   POST /api/auth/login, GET /api/auth/me (COOKIES/HEADERS params shown).
3. Clicked **Deploy Learning** ("Configuration Updated Successfully").
4. Enforcement probes after deployment (all via WAF, Host api.agt3.lab):
   - Valid create `{"name":"ok-item"}` → **201** (passes).
   - Wrong-typed parameter `{"name":12345}` → **400 WAF** (reference id d65e2f8e…).
   - Unknown/undeclared parameter `{"unknownfield":"zzz"}` → **400 WAF** (reference id 43df58f4e…).

## Evidence
- WAF-108_discovery_after_swagger.png — discovery table after import (8 API entries)
- agt3_swagger.json — imported spec
- WAF-108_valid.txt / wrongtype.txt / unknownparam.txt — enforcement results

## Expected vs actual
- Expected: Swagger upload → positive model; wrong-typed and unknown parameters enforced.
- Actual: Yes — P. (API endpoints discovered; type + allow-list enforcement observed.)

## Status: P
## Notes
- Deployed learning/validation rules created for the AGT3-api listener will be cleaned up with the
  listener at end of Batch 2.
