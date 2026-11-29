# WAF-157 — Evasion / bypass test
- Date/time: 2026-11-27 13:35–13:45 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Probes: see evasion_results.txt / evasion2.txt run logs (raw evidence in /tmp/waf-a1/); per-variant HTTP results recorded in tracker.
- Status: PP
- Notes: 1 UnIoN SeLeCt NULL-- blocked; 1 UN/**/ION SEL/**/ECT NULL-- (comment-split) PASSES; 1/*!50000UNION*/ SELECT NULL-- blocked; case-varied XSS <ScRiPt>/<img OnErRoR> blocked. Gap: comment-based splitting.
