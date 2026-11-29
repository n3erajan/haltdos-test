# WAF-171 — Evasion / bypass test
- Date/time: 2026-11-27 13:35–13:45 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Probes: see evasion_results.txt / evasion2.txt run logs (raw evidence in /tmp/waf-a1/); per-variant HTTP results recorded in tracker.
- Status: F
- Notes: Direct origin :8080 (Apache/DVWA) has NO WAF — SQLi passes & executes (environmental bypass if reachable). Host-header & alt path via :80 blocked.
