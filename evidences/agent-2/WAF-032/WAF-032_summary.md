# WAF-032 - Whitelist Rule: exempt false positive
- Whitelist rule AGT2-WAF032-wl (998003001 area) set to skip rule 998001002 for /search*
- GET /search?q=forbidden-term -> 404 pass (was 403) - whitelist override works
- Control /prio?flag=1 stays 403 (rule not whitelisted)
- Status: P. Evidence: WAF-032_settings_fullpage.png
