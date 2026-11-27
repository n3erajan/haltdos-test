# Agent 3 — Platform / Bot / TLS / Monitoring / Load & Performance · Working Tracker

Role: platform & infrastructure testing (ML/learning, bot protection, DDoS &
traffic controls, geo/IP lists, upload antivirus, TLS/SSL, advanced protection,
performance/load measurement).

**Only this file and `evidences/agent-3/` may be edited by Agent 3.**
Status legend: NT / P / F / PP / NA.

Credentials: WAF GUI `https://10.254.252.31:9000/` — user `haltods` (try
`haltdos` if login fails); password: ask the operator at session start.
DVWA `http://10.254.252.31/login.php` — `admin` / `password`.
Use `curl -k`. Keep Operational Mode = **MITIGATION**; restore after tests.
Prefix all objects you create with `AGT3-`. For load tests: keep them small,
bounded and pre-approved (max 500 requests / agreed ceilings in the plan).

## Batch 1 (immediate — 49 tests)

| ID | Test | Status | Result / Evidence | Remarks |
|---|---|---|---|---|
| WAF-026 | Machine-learning zero-day detection | [ ] NT | | |
| WAF-070 | Crawler lists: allowed, bad, suspicious | [ ] NT | | |
| WAF-071 | Bot request rate, burst and track duration | [ ] NT | | |
| WAF-072 | Tor traffic handling | [ ] NT | | |
| WAF-073 | Anonymous proxy traffic | [ ] NT | | |
| WAF-074 | Bad reputation traffic (Threat Stream) | [ ] NT | | |
| WAF-075 | Advanced bot protection: FINGERPRINT | [ ] NT | | |
| WAF-076 | Token validation (X-Bot-Token) | [ ] NT | | |
| WAF-077 | Human verification challenge types | [ ] NT | | |
| WAF-078 | Challenge thresholds and difficulty | [ ] NT | | |
| WAF-079 | Automated scraping protection (KB 1035) | [ ] NT | | |
| WAF-080 | Brute-force protection on login (KB 1013) | [ ] NT | | |
| WAF-081 | TLS fingerprinting (JA3 / JA4) | [ ] NT | | |
| WAF-083 | Layer 7 flood: controlled rate-limit validation | [ ] NT | | |
| WAF-084 | Connection handling: limits, keep-alive, timeouts | [ ] NT | | |
| WAF-085 | Profile IP blacklist / whitelist prefixes | [ ] NT | | |
| WAF-086 | Geo-fencing by country | [ ] NT | | |
| WAF-087 | Temporary blacklist duration and tarpit | [ ] NT | | |
| WAF-091 | IPv6 handling (KB 1014) | [ ] NT | | |
| WAF-092 | Threat intelligence feed blacklist (Settings > Blacklist) | [ ] NT | | |
| WAF-093 | Global IP whitelist / blacklist | [ ] NT | | |
| WAF-094 | Malicious source protection (edition tiers) | [ ] NT | | |
| WAF-095 | Traffic anomaly: learning Error Rate / Drop Rate | [ ] NT | | |
| WAF-096 | Dedicated DDoS module (separate docs) | [ ] NT | | |
| WAF-114 | Internal antivirus: EICAR | [ ] NT | | |
| WAF-116 | Secure upload end-to-end (KB 1008) | [ ] NT | | |
| WAF-118 | SSL offloading and certificate assignment | [ ] NT | | |
| WAF-119 | TLS protocol versions | [ ] NT | | |
| WAF-120 | Cipher suite profile: Modern / Intermediate / Old / Custom | [ ] NT | | |
| WAF-121 | Invalid certificate handling | [ ] NT | | |
| WAF-122 | Expired certificate handling | [ ] NT | | |
| WAF-123 | Client certificate authentication | [ ] NT | | |
| WAF-124 | HTTP to HTTPS redirect (KB 1001 / 1020) | [ ] NT | | |
| WAF-125 | Upstream TLS (encrypt traffic to origin) | [ ] NT | | |
| WAF-126 | HTTPS inspection and decryption (KB 1071/1077) | [ ] NT | | |
| WAF-127 | OCSP stapling and session settings | [ ] NT | | |
| WAF-128 | HTTP/2 | [ ] NT | | |
| WAF-129 | Certificate lifecycle: upload, renew, Let's Encrypt | [ ] NT | | |
| WAF-133 | Security profile management: create, clone, assign, share | [ ] NT | | |
| WAF-134 | Application-specific policies (Website vs Web Service vs WebSocket) | [ ] NT | | |
| WAF-135 | Learning and Discovery workflow | [ ] NT | | |
| WAF-187 | Baseline latency and throughput: direct vs BYPASS | [ ] NT | | |
| WAF-188 | Inspection overhead: RECORD vs MITIGATION | [ ] NT | | |
| WAF-189 | Overhead of Paranoia level, LibInjection and signature validation | [ ] NT | | |
| WAF-190 | Rule-count and regex complexity impact | [ ] NT | | |
| WAF-191 | Large request/response and upload performance | [ ] NT | | |
| WAF-192 | TLS handshake and keep-alive performance | [ ] NT | | |
| WAF-194 | Concurrency ramp to an agreed ceiling | [ ] NT | | |
| WAF-195 | Configuration deployment under traffic | [ ] NT | | |

## Batch 2 (needs SSH/server access or infrastructure — 13 tests, do NOT run yet)

| ID | Test | Status | Notes |
|---|---|---|---|
| WAF-082 | Mobile app protection (Anti-BOT Mobile SDK) | [ ] NT | SDK license/integration |
| WAF-097 | REST API: baseline and inspection | [ ] NT | needs API endpoint on origin |
| WAF-103 | User Groups: API authentication | [ ] NT | needs API endpoint on origin |
| WAF-105 | WebSocket protection | [ ] NT | needs WS endpoint on origin |
| WAF-108 | API discovery with Swagger upload (positive model) | [ ] NT | needs API schema/endpoint |
| WAF-115 | External AV via ICAP | [ ] NT | needs ICAP/ClamAV server |
| WAF-148 | Syslog export (KB 1016 / 3010) | [ ] NT | needs syslog collector |
| WAF-149 | SIEM / SOAR / API integration | [ ] NT | needs downstream integration |
| WAF-153 | Alarms, e-mail notification and webhooks | [ ] NT | needs SMTP/webhook receiver |
| WAF-179 | Log correlation: client -> WAF -> origin | [ ] NT | needs origin logs |
| WAF-185 | Syslog / API parity with UI | [ ] NT | needs syslog collector |
| WAF-186 | Health, error and alarm events | [ ] NT | needs origin stop/start |
| WAF-197 | Learning mode resource overhead | [ ] NT | needs WAF host telemetry |
