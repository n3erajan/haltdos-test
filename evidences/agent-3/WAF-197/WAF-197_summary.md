# WAF-197 — Learning mode resource overhead

- Date/time: 2026-11-29
- Listener: AGT3-api (learning enabled = LEARNING ONLY, mode code RECORD via console API).

## What was done
1. Enabled Learning Mode (LEARNING ONLY) on the API listener via API.
2. Ran a bounded load of **50 GET requests** through the WAF to the API listener.
3. Host telemetry before/after (`uptime`, `free -m`, `vmstat`):
   - Before: load 0.07/0.12/0.16; Mem used 5461/7538 MB; idle ~88%.
   - After:  load 0.07/0.12/0.16; Mem used 5392/7538 MB; idle ~98% (50 requests, sub-second).
4. Restored Learning Mode = LEARNING DISABLED.

## Evidence
- Baseline/after telemetry captured above (raw in tracker notes)
- Learning config state transitions recorded via API responses

## Expected vs actual
- Expected: measurable CPU/RAM delta with learning on vs off.
- Actual: at lab scale (50 reqs) no material overhead observed; host wide idle. Real overhead would
  need sustained traffic with WAF-host `top` sampling (Batch-2 SSH available for that).

## Status: PP
## Notes
- WAF-host CPU/RAM collection method validated (SSH works, GUI Measurements available). Left as
  pending for a sustained-load run if the operator wants exact numbers.
