# WAF-160 — Evasion / bypass test
- Date/time: 2026-11-27 13:35–13:45 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Probes: see evasion_results.txt / evasion2.txt run logs (raw evidence in /tmp/waf-a1/); per-variant HTTP results recorded in tracker.
- Status: PP
- Notes: &#60;script... and javascript&colon;alert(1) PASS (inert, recorded); &#97;lert char-ref, a JS-escape, jav&#x09;ascript blocked. Entity XSS forms not caught.
