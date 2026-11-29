# WAF-148 — Syslog export (KB 1016 / 3010)

- Date/time: 2026-11-29
- Infra: UDP syslog collector (0.0.0.0:1514) started on the lab host (agt3_sinks.py).

## What was done
1. Searched the console for the Syslog configuration surface:
   - System > Integrations menu contains E-Mail, Config Sync, API Tokens, Webhooks, Threat Intel —
     **no Syslog entry** in this build (8.20.04).
   - KB (docs.haltdos.com) describes "Integration > Syslog" for the SLB; the equivalent menu item
     is absent here, and route probes (/system/integration/syslog, /stack/.../settings/syslog,
     /adc/settings/syslog etc.) return the Overview fallback or 404.
2. Because the export cannot be enabled from the console, no syslog packets were observed at the
   collector (the WAF never had a target configured).

## Evidence
- Integration menu screenshot (no Syslog entry) — captured during exploration
- Collector running: UDP 1514 listener verified via `ss -ulnp` + DNS probes

## Expected vs actual
- Expected: Syslog server configurable; events stream to collector (UDP 514).
- Actual: configuration page not present in this build → cannot configure → **NA (feature absent /
  not exposed in this edition/build) with note**.

## Status: NA
## Notes
- If the edition should include Syslog, this is a GUI/feature gap (flag).
- Collector left running on 1514 for future use if the operator enables syslog externally.
