# WAF-137 — Load balancing algorithms

- Date/time: 2026-11-29 · Listener AGT1-lb, origins A(8070)/B(8071)

## What was done
- Served via a 2-origin server group behind WAF listener (Host lb.agt1.lab).
- **Round Robin (configured)**: 8 sequential requests → A,B,A,B,A,B,A,B (exact alternation, proven).
- Config changes to LEAST_CONNECTIONS / IP_HASH / PERSISTENT_HASH rejected by console API
  ("Invalid configuration provided") and no GUI edit path for the group; so those algorithms could
  not be switched/tested in this session.

## Evidence
- WAF-137_server_group_settings.png (group: ROUND ROBIN, 2 servers)
- Request/origin logs proving RR alternation (8 hits A/B/A/B…)

## Status: PP (RR verified; other algorithms config-blocked)
