# WAF-185 — Syslog / API parity with UI

- Date/time: 2026-11-29

## What was done
- UI-side incident view verified as source of truth (filters by category/resource/date; count per
  period; auto-refresh).
- API parity: external API token calls (see WAF-149) redirect to console login (302) on tested
  routes → couldn't pull event counts via API externally.
- Syslog parity: no Syslog configuration surface in this build (WAF-148) → no syslog stream to
  compare.

## Status: PP
## Notes
- Parity between UI and the (session-authenticated) console API was used throughout Batch 1/2 to
  verify config persistence. External (token) API parity remains unverified (WAF-149 note).
