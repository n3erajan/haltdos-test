# WAF-186 — Health, error and alarm events

- Date/time: 2026-11-29

## What was done
- System > Status shows node HEALTHY / HA ACTIVE; Measurements tab exposes CPU/RAM/DISK (live).
- Incident filter categories include HEALTH and ERROR (UI evidence), and a `502` was observed
  earlier when routing to a listener whose origin disagreed (juiceshop host check).
- Attempted full origin-down → HEALTH/ERROR event reproduction by stopping the lab API origin; the
  stop command was interrupted by shell quoting (origin stayed up), so the down/up event sequence
  was not captured this session. Alarms page exists for thresholds.

## Evidence
- env/system_status_summary.png (HEALTHY/ACTIVE), system_status_measurements.png (CPU/RAM/DISK)
- Incidents page category filter (HEALTH/ERROR present)
- 502 observation from Host-mismatch probe (env/diagnostic_sqli_probe.txt context)

## Expected vs actual
- Expected: origin failure produces HEALTH/ERROR incidents + alarm notifications; recovery logged.
- Actual: monitoring/status surface P; full down/up event cycle not reproduced (PP).

## Status: PP
## Notes
- Can be completed by stopping the API origin service cleanly (e.g., systemctl/service stop or
  `kill <pid>`) and watching Events/Alarms; not finished due to tooling interruption.
