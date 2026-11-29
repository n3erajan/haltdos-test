# WAF-172 — False positive: natural text with SQL words and apostrophes
- Date/time: 2026-11-27 13:50 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Status: P
- Notes: O'Brien, D'Angelo, "Select a product from the union of states", "drop me a line", "insert coin", "1 or 2 items", "2025--2026" all pass (200). No FPs on natural SQL-like text/apostrophes at LOW.
