# WAF-163 — Evasion / bypass test
- Date/time: 2026-11-27 13:35–13:45 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Probes: see evasion_results.txt / evasion2.txt run logs (raw evidence in /tmp/waf-a1/); per-variant HTTP results recorded in tracker.
- Status: PP
- Notes: SQLi body blocked as urlencoded/JSON/XML/multipart/YAML/no-CT/mismatch; text/plain passes — uninspected type.
