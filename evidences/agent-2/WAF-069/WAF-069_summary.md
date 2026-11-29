# WAF-069 — Upstream (routing) rule

- Date/time: 2026-11-29 · Listener AGT2-proxy

## What was done
1. Created second server group **AGT2-API** (origin 127.0.0.1:8086, API echo) via Add Server Group
   GUI — group appears with servers column empty.
2. Server attachment to the new group was not achievable: API writes for SERVER_GROUPS return
   "Invalid configuration provided" and the GUI exposes no add/edit-server control for a group
   (only Add/Delete group). Therefore the second group has no live server.
3. Upstream Rules UI (Rules → Upstream) captured: Add Rule + condition builder (location URL,
   condition PATTERN_EXISTS, group select listing DEFAULT + AGT2-API). Inline rule creation via
   automation did not complete (no rule row created).
4. Runtime routing to the second group not testable (group empty).

## Evidence
- WAF-069_upstream_rules_page.png, WAF-069_add_group_modal.png (settings)

## Expected vs actual
- Expected: URL /API → second group; other traffic → default; verified via both origin logs.
- Actual: second-group creation works; attaching servers & creating the routing rule blocked in this
  session → PP.

## Status: PP
## Notes
- Coordinator/operator: attach an origin to AGT2-API (or use the group-write path) and re-run
  `/API/*` vs `/` comparison; the group and rule UI are present.
