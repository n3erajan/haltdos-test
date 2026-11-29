# WAF-178 — Regression: tuning does not open a bypass
- Date/time: 2026-11-27 13:57 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Status: NA
- Notes: Whitelist-rule FP tuning belongs to Agent 2 (WAF-032/033) — no whitelist created here. Regression re-check after all our tests: SQLi (403), XSS (403), LFI (403) still caught on the same URIs; no bypass introduced by our mode/paranoia/signature restores.
