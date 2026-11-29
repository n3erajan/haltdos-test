# WAF-177 — False positive: HAR/log replay of production-like traffic
- Date/time: 2026-11-27 13:56 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Status: P
- Notes: 15-request bounded legitimate replay (pages/assets with authenticated session): 0 blocked (no FPs on normal traffic). Note: full 1h HAR replay not feasible on this lab; sample scale much smaller than plan.
