# WAF-174 — False positive: API payloads, tokens and encoded data
- Date/time: 2026-11-27 13:52 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Status: P
- Notes: JWT Bearer header, JSON with escaped quotes and URLs, 200KB base64 PNG in JSON, and 1.5KB/3KB cookies all pass (200). No FP on API payloads at these sizes.
