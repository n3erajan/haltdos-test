# WAF-141 — Caching

- Date/time: 2026-11-29 · Listener AGT1-lb

## What was done
- PERFORMANCE module (API GET) shows CACHING enabled: cacheMethods GET/HEAD, minUseThresholdForCaching=3,
  cacheValidTime=5s, cacheResponseCode [200,304], **mimeTypeFilter/uriRegexFilter empty**.
- Probe: 8 rapid GETs to the same URL `http://lb.agt1.lab/static/same.txt` → origin logs show all 8
  hits (4 A + 4 B) — i.e., no cache serving occurred with empty filter sets.
- Since cache filters are configurable in UI but the API write to set them was rejected (404) and GUI
  edit is only available on the page (no one-click save in automation), effective caching was not
  demonstrated; the engine is enabled but inactive without matching filters.

## Evidence
- WAF-141_caching_settings.png (caching page)
- Origin logs: same.txt counters (4+4) + per-request X-Origin outputs

## Status: PP (feature configurable/enabled; runtime caching not observed with default empty filters)

## Notes
- Recommend operator enable uriRegexFilter/mimeTypeFilter via GUI, then re-run same-URL test.
