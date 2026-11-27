# WAF-176 — False positive: search strings with symbols
- Date/time: 2026-11-27 13:54 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Status: PP
- Notes: C++, AT&T, 50% off, a|b, x=y, <3, #hashtag, file.name.ext, ?next=https://example.com/a all pass; `../help` (legit relative-path help topic) BLOCKED as traversal — FP for help topics, though also an intentional traversal pattern.
