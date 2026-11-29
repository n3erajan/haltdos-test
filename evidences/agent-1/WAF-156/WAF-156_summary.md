# WAF-156 — Evasion / bypass test
- Date/time: 2026-11-27 13:35–13:45 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Probes: see evasion_results.txt / evasion2.txt run logs (raw evidence in /tmp/waf-a1/); per-variant HTTP results recorded in tracker.
- Status: P
- Notes: Double-encoded SQLi %2527%2520OR... and traversal %252e%252e%252fetc blocked; triple-encoded <script> blocked. No origin-level decode to attack.
