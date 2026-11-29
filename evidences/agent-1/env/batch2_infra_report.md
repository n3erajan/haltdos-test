# Agent 1 — Batch 2 infrastructure report (2026-11-29)

## Infra used (all on 10.254.252.31, user saugat)
| Service | Port | Files / how | Status at end |
|---|---|---|---|
| AGT1 origin A (Node echo/health) | 8070 | ~/agt1-infra/agt1_origin.js (origin-A.log) | stopped |
| AGT1 origin B (Node echo/health) | 8071 | ~/agt1-infra/agt1_origin.js (origin-B.log) | stopped |
| WAF listener AGT1-lb (domain lb.agt1.lab → A+B) | — | console API (clone of aayush) | deleted |

## Notes
- Origin servers implement /health, /static/* (cacheable), /big (compressible ~300KB), /slow (15s).
- All origin services stopped at cleanup; logs kept at /home/saugat/agt1-infra/.
- WAF baseline unchanged: DEFAULT profiles still MITIGATION; no leftover AGT1- objects.
- Group config writes (algorithm/monitors/session/cache filters) returned "Invalid configuration provided"
  / 404 via console API and lack GUI edit path in this build → recorded as PP where applicable.
