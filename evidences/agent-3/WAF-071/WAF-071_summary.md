# WAF-071 — Bot request rate, burst and track duration

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA), DEFAULT profile — Bot Protection module

## What was done
1. Configured maxBotRequestRate=5, maxBotRequestBurst=8, botTrackDuration=10s (API, confirmed saved).
   Defaults before test: 20 / 30 / 30s.
2. Sent 30 rapid sequential GETs from one client IP to `http://10.254.252.31/login.php?burst=N`.
   Result: all 30 returned HTTP 200 (no rate-limit drops).

## Evidence
- WAF-071_burst_statuses.txt — 30 status codes (all 200)
- WAF-070_bot_protection_page_before.png — bot settings page (rate/burst/track controls)

## Expected vs actual
- Expected: exceeding rate/burst from a single IP → temporary limit/drop/challenge.
- Actual: no limiting observed. Control (same listener, signature MITIGATION) drops SQLi — data plane live.
  Rate limiting may apply only to bot-classified traffic (classification requires the bot/fingerprint
  engine to identify the client as a bot) — could not be triggered with plain HTTP requests.

## Status: PP (controls configurable; enforcement not triggered in lab conditions)
## Notes
- Config restored to defaults after test. Verify with a real bot-classified client/UA if required.
