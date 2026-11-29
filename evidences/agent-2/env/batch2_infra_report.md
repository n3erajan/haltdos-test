# Agent 2 — Batch 2 infrastructure report (2026-11-29)

## Infra used (all on 10.254.252.31, user saugat)
| Service | Port | Files / how | Status at end |
|---|---|---|---|
| AGT2 origin MAIN (Node, logs remote/XFF/XRI) | 8085 | ~/agt2-infra/agt2_origin.js (origin-MAIN.log) | stopped |
| AGT2 origin API (Node echo) | 8086 | ~/agt2-infra/agt2_origin.js (origin-API.log) | stopped |
| WAF listener AGT2-proxy (domain t2.agt2.lab → MAIN) | — | console API (clone of aayush) | deleted |
| Server group AGT2-API (empty servers) | — | GUI Add Server Group | deleted with listener |

## Config changes made & reverted
- Operational mode: REVERSE_PROXY → IP_TRANSPARENCY (broke service; reverted to REVERSE_PROXY).
- clientIpLocation: SRC_IP → X_FORWARDED_FOR (tested; reverted to SRC_IP).
- GEO_IP blacklist 203.0.113.9/32 added for XFF test (cleared).

## Notes
- Origin logs (ground truth) left at /home/saugat/agt2-infra/origin-MAIN.log.
- WAF baseline restored; no leftover AGT2- objects running.
