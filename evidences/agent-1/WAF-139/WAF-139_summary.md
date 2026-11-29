# WAF-139 — Soft down (KB 1026)

- Date/time: 2026-11-29 · Listener AGT1-lb

## What was done
- Server entries expose `mode` field (READY) but enabling DRAIN/SOFT_DOWN and session persistence
  requires server-group configuration writes that were rejected by the console API ("Invalid
  configuration provided") and have no GUI edit path for the DEFAULT group.
- Therefore clean drain behavior (live sessions complete; new sessions avoid drained server) could
  not be configured/tested.

## Status: PP (feature config not settable in this session; expected behavior unverifiable)
## Notes
- Runtime evidence of server-level down/up management exists via WAF-138/196 (kill/restart).
