# WAF-196 — Availability: origin failure & recovery

- Date/time: 2026-11-29 · Listener AGT1-lb

## What was done
- While continuously probing the listener (steady small load):
  1. Stopped origin A. All subsequent probes → **200** served by origin B (no client-visible errors).
  2. Restarted origin A; within seconds traffic alternated again (A,B,…) — recovery without config
     changes, all 200.

## Evidence
- WAF-138 run outputs (failover window) + recovery loop (post1..10 all 200, A serving again)
- origin logs (B burst while A down; A resumes on recovery)

## Status: P (zero client-visible errors during primary loss; recovery observed)
