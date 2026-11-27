# WAF-095 — Traffic anomaly: learning Error Rate / Drop Rate

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA) — Settings > Learning

## What was done
- Verified the anomaly-learning controls exist on the listener Learning page:
  - **Error Rate** (max allowed error rate from source IP/minute beyond which the IP is temporarily blacklisted)
  - **Drop Rate** (max allowed drop rate from source IP/minute beyond which the IP is temporarily blacklisted)
  - plus Sampling Rate, Trigger Threshold, IP Prefixes.
- Enabled Learning Mode = LEARNING ONLY with these fields present (values 0 currently).

## Evidence
- WAF-135_learning_enabled.png — learning page showing Error Rate / Drop Rate controls (URL visible)

## Expected vs actual
- Expected: WAF learns per-sourceIP error/drop rates and automatically temp-blacklists offenders.
- Actual: controls exist and are configurable (P for feature presence/configuration). Actual
  auto-blacklist behaviour requires sustained error/drop traffic + threshold; not fully exercised
  in limitations (PP).

## Status: PP
## Notes
- Values left at defaults (0) — no change needed for other tests.
