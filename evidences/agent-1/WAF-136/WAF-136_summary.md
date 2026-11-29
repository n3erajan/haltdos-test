# WAF-136 — Health monitors (all types)

- Date/time: 2026-11-29 · Listener AGT1-lb (lb.agt1.lab; origins A=127.0.0.1:8070, B=127.0.0.1:8071)

## What was done
- Server Groups page shows DEFAULT group MONITOR=NONE; MONITORS module (API GET) empty.
- Attempted to add monitors / change algorithm through the console API
  (LISTENER:…:SERVER_GROUPS:… and :MONITORS) — writes return "Invalid configuration provided" / 404
  for these sub-resources in this build; GUI also lacks an edit/update path for the DEFAULT group
  (only Add/Delete). So active HTTP/HTTPS/TCP/custom monitors could not be configured.
- Failover behavior (origin killed → traffic instantly served by the healthy origin, zero 5xx) shows
  the platform does detect unavailable backends in practice (passive detection), but formal monitor
  types + HEALTH incidents could not be exercised.

## Status: PP (feature surface present; monitor configuration not completable via available UI/API)
## Notes
- HEALTH/ERROR categories exist in Incidents (proven in B1), but no HEALTH incident was produced here.
