# Agent 3 — Batch 2 infrastructure report (2026-11-29)

## Infra stood up (all on 10.254.252.31, user saugat)
| Service | Port | Files / how | Status at end |
|---|---|---|---|
| AGT3 API echo (Node) | 8090 | ~/agt3-infra/agt3_api.js (logs api-access.log) | stopped |
| AGT3 WebSocket echo (Node + ws) | 8095 | ~/agt3-infra/agt3_ws.js | stopped |
| SMTP sink + webhook receiver + UDP syslog collector (Python) | 1025 / 8099 / 1514 | ~/agt3-infra/agt3_sinks.py | stopped |
| WAF listener AGT3-api (domain api.agt3.lab → 127.0.0.1:8090) | — | console API | deleted |
| WAF listener AGT3-ws (domain ws.agt3.lab → 127.0.0.1:8095) | — | console API | deleted |
| API token AGT3-token (SYSTEM/ADMIN) | — | console UI | deleted |
| Forward auth (JWT/HMAC issuer) on AGT3-api | — | console UI/API | reverted (disabled) |
| SMTP notification config | — | console UI | reverted (disabled) |
| Learning mode (API listener) | — | console API | reverted (disabled) |

## Notes
- All host services were stopped at cleanup; logs remain under /home/saugat/agt3-infra/
  (api.log, ws.log, api-access.log, smtp.log, webhook.log, syslog.log, sinks.log).
- WAF baseline unchanged: DEFAULT profiles remain MITIGATION; DVWA untouched.
- Nothing was left running or configured on the WAF side (verified).
