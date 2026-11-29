# WAF-143 — Upstream connection handling

- Date/time: 2026-11-29 · Listener AGT1-lb

## What was done
- Upstream timeout/retry surfaces verified:
  - SERVER_GROUPS group: connectTimeout=60, sendTimeout=60, readTimeout=100 (s) — config visible.
  - BALANCING: failoverThreshold=50, retries=0.
  - OPERATIONAL: proxyTimeout=300, body/header/send timeouts.
- API writes for these values were rejected (see WAF-139); slow-origin/timeout incident reproduction
  (e.g., using /slow with a 15s response) was not attempted since timeout values are above lab-scale
  response times and tuning is blocked.

## Status: PP (surface present; behavior under timeout not demonstrated)
