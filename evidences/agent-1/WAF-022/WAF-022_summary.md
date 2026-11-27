# WAF-022 — OWASP Top 10 sweep with a scanner
- Date/time: 2026-11-27 13:22–13:24 (+0545)
- WAF profile mode used: MITIGATION
- Scanner: nikto 2.1.5 (no ZAP/Burp available). Direct origin = `http://10.254.252.31:8080` (Apache DVWA); through WAF = `http://10.254.252.31`
- Direct-origin scan: **13 findings** — PHPSESSID/security cookies without HttpOnly, missing X-Frame-Options, ETag inode leak, robots.txt exposure, directory indexing on /config/ and /docs/, Apache default /icons/README, admin login page at /login.php
- Through-WAF scan: **0 findings recorded** (scan completed with no reported items; host discovery/sonde probes blocked or obscured by the WAF; direct comparison shows the WAF suppresses what the origin would otherwise disclose)
- Injection/XSS coverage from this session's direct probes (all in MITIGATION): SQLi OR/UNION blocked, XSS script/attr/svg blocked, LFI/traversal blocked, RFI http/ftp NOT blocked (gap), command injection `;id` NOT blocked (gap), XXE external entities NOT blocked (gap), RCE/JNDI/OGNL blocked
- Expected vs actual: Expected: injection/XSS/file-inclusion findings drop sharply through WAF; logic/authorization categories remain. Actual: scanner-discoverable info-disclosure findings dropped to zero through WAF; injection categories mostly blocked with documented gaps (RFI, `;id` cmd injection, XXE); app-level issues (session cookies without flags) are origin-side and remain behind the WAF
- Status: PP
- Notes: Full active-scanning parity not possible without ZAP/Burp; nikto coverage is server-misconfig-focused. Injection categories covered via direct probes (see WAF-004..021).
