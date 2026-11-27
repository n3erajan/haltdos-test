# WAF-034 - Rate Limit Rule: rate/burst/duration
- Rule AGT2-WAF034-rate (limit 20/s burst 30 on /ratelimit*): 45 rapid requests -> 31 passed, 14 blocked (403) after burst
- Status: P.
