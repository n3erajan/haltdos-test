# WAF-138 — Failover and backup servers (KB 1027)

- Date/time: 2026-11-29 · Listener AGT1-lb

## What was done
- Stopped origin A (127.0.0.1:8070) while both servers were in the group.
- Immediately continued requests (15 sequential) → **all 200**, and every request was served by
  **origin B** (B’s log shows the burst). No client-visible error window in the sample.
- Restarted A → traffic alternates again (A,B,…) without config changes. Recovery verified.

## Evidence
- WAF-138 run output (codes all 200; bodies all origin-B during A-down)
- origin-B.log tail (fo2=10..15 during failure), origin-A.log tail (last A entry before kill)

## Status: P (failover to surviving server works; no 5xx observed)

## Notes
- Detection window ≤ time to first probe after stop (passive detection appeared immediate in sample).
