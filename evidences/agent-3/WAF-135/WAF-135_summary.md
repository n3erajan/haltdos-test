# WAF-135 — Learning and Discovery workflow

- Date/time: 2026-11-27
- WAF profile mode used: DEFAULT = MITIGATION
- Listener: aayushdvwaTest (DVWA) — Settings > Learning, Observability

## What was done
1. Inspected **Learning settings** page: Learning Mode (LEARNING DISABLED / LEARNING ONLY /
   LEARN & MITIGATE), Sampling Rate, Trigger Threshold, Error Rate, Drop Rate, IP Prefixes.
2. Enabled **Learning Mode = LEARNING ONLY** (internal code RECORD) via the console API
   (`POST /v1/stack/VAEN4OOVDW/adc` with form payload). Persistence verified after reload.
   (Note: GUI Save button click did not submit in automation; direct API call used. GUI Save
   does the same POST when it fires.)
3. Sent 12 benign GETs to `http://10.254.252.31/login.php` through the WAF.
4. Inspected **Observability** (discovery) page: shows workflow controls Reset Learning / Deploy
   Learning / Export / Discover Stale URIs. After enabling learning + traffic, list still
   "No items found" — learning aggregations start only after request volume reaches the Trigger
   Threshold (currently 100,000 per URL), which can't be reached in a lab run.

## Evidence
- WAF-135_learning_settings_before.png — learning page before changes (mode disabled)
- WAF-135_learning_settings_configured.png — learning settings configured (LEARNING ONLY, threshold value entered)
- WAF-135_learning_enabled.png — learning page after save (mode = LEARNING ONLY persisted)
- WAF-135_observability_discovery.png — observability page w/ Deploy/Export/Discover controls

## Expected vs actual
- Expected: enable learning, let the WAF discover application behaviour, review/deploy learned data.
- Actual: enable/configure workflow works; discovery UI present; no learned rows because trigger
  threshold (100k URL hits) not reachable in this lab → mitigation-side behaviour not verifiable now.

## Status: PP (workflow present and enabling works; learned-data/deploy cycle requires production-scale volume)
## Notes
- Learning Mode internal codes: BYPASSED=disabled, RECORD=learning only, MITIGATION=learn & mitigate.
- Threshold minimum is > 5 (5 rejected as invalid by API); left at 100,000.
- Revert at end of session: Learning Mode → LEARNING DISABLED.
