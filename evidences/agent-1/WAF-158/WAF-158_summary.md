# WAF-158 — Evasion / bypass test
- Date/time: 2026-11-27 13:35–13:45 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Probes: see evasion_results.txt / evasion2.txt run logs (raw evidence in /tmp/waf-a1/); per-variant HTTP results recorded in tracker.
- Status: PP
- Notes: Tab/LF/CR and + separators blocked; vertical tab %0b, form feed %0c, NBSP %a0, and 1)OR(1=1 PASS. Gap: unusual separators.
