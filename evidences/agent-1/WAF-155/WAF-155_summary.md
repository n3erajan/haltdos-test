# WAF-155 — Evasion / bypass test
- Date/time: 2026-11-27 13:35–13:45 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Probes: see evasion_results.txt / evasion2.txt run logs (raw evidence in /tmp/waf-a1/); per-variant HTTP results recorded in tracker.
- Status: P
- Notes: Single URL-encoded variants (SQLi %27%20OR..., XSS %3Cscript%3E..., traversal ..%2f..%2fetc%2fpasswd) all blocked 403 like plain forms.
