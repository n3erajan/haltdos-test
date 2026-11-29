# WAF-105 — WebSocket protection

- Date/time: 2026-11-29
- Infra: Node ws echo server 10.254.252.31:8095 → new WAF listener **AGT3-ws** (domain ws.agt3.lab,
  origin 127.0.0.1:8095, webSocketEnabled=true set on listener operational config).

## What was done
1. Direct origin sanity (bypass WAF): `ws://10.254.252.31:8095` connects, sends AGT3-WS-READY,
   echoes all frames (normal, XSS, SQLi, JSON, big) — client+server OK.
2. Through WAF: `ws://10.254.252.31/ws` with Host ws.agt3.lab → **connection rejected**.
   - wscat / ws client: `ERROR Unexpected server response: 426`
   - Raw Upgrade handshake: HTTP/1.1 **426 Upgrade Required**, body `Error Code: 426, Reference Id: 8e7cf257…`
     (WAF-generated).
3. Attempts: plain HTTP Upgrade to /ws; with/without extra headers — same 426.

## Evidence
- WAF-105_ws_frames.txt (direct origin OK), WAF-105_ws_waf_426.txt (WAF 426)

## Expected vs actual
- Expected: WebSocket endpoint reachable through the WAF; frames inspected (XSS/SQLi/oversize handled).
- Actual: WebSocket upgrade does not pass the WAF listener (426). No frame inspection occurred because
  the connection never establishes. → F (feature not functional in current config/build).

## Status: F
## Notes
- Possibly requires STREAM service type or alternate listener/upstream config; recommend vendor guidance.
- AGT3-ws listener deleted at end of Batch 2.
