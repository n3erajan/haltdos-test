# WAF-070 — Crawler lists: allowed, bad, suspicious

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA), DEFAULT profile (MITIGATION) — Bot Protection module

## What was done
1. Configured via console API (referenceId LISTENER:ohgfgfwv122xpdqi:PROFILES:esolvepve6n6ov4i:BOT):
   - allowedCrawlers = ["AGT3-GoodBot/1.0"]  → should be allowed
   - badCrawlers = ["AGT3-BadBot/1.0"]  → should be dropped
   - suspiciousCrawlers = ["AGT3-SusBot/1.0"]  → should be rate-limited
   Config accepted ("Configuration Updated Successfully") and confirmed persisted via GET.
2. Sent requests with each UA to `http://10.254.252.31/login.php`:
   - AGT3-GoodBot/1.0 → HTTP 200 (DVWA login page reached)
   - AGT3-BadBot/1.0 → HTTP 200 (origin reached — expected DROP)
   - AGT3-SusBot/1.0 → HTTP 200 (origin reached)
3. Re-tested with advancedProtection=ANY: same results (200).
4. Control: an SQLi probe to the same listener was DROPPED (403) with an incident on aayushdvwaTest —
   proving the WAF data plane evaluates the listener and signature mitigation is live.

## Evidence
- WAF-070_bot_protection_page_before.png — bot protection settings page
- WAF-070_allowed_response.txt, WAF-070_bad_response.txt, WAF-070_suspicious_response.txt
- WAF-070_bad_afterANY.txt, WAF-070_suspicious_afterANY.txt
- WAF-070_bad_host_aayush.txt / _host_nirajan.txt / _host_juiceshop.txt (Host-header routing check)

## Expected vs actual
- Expected: bad crawler UA dropped; suspicious crawler limited; allowed crawler passes.
- Actual: all UAs passed (200). Crawler-lists accepted by config API but not enforced on traffic in the
  current engine state. Signature-based protections (MITIGATION) confirmed working on the same listener.

## Status: PP (configuration workflows present; traffic enforcement not observed — flag F-01)
## Notes
- Config restored to defaults after the test (no leftover).
- The gate that activates crawler enforcement could not be determined from the GUI (no enable/disable
  switch found for the bot module beyond advancedProtection). Recommend vendor KB/manual check.
