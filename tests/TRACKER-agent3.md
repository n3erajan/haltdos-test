# Agent 3 — Platform / Bot / TLS / Monitoring / Load & Performance · Working Tracker

Role: platform & infrastructure testing (ML/learning, bot protection, DDoS &
traffic controls, geo/IP lists, upload antivirus, TLS/SSL, advanced protection,
performance/load measurement).

**Only this file and `evidences/agent-3/` may be edited by Agent 3.**
Status legend: NT / P / F / PP / NA.

Credentials: WAF GUI `https://10.254.252.31:9000/` — user `haltdos` (password supplied
by operator at session start; not stored in repo). DVWA `http://10.254.252.31/login.php`
— `admin` / `password`. Use `curl -k`. Operational Mode baseline = MITIGATION (restored).
Prefix for created objects: `AGT3-` (all deleted at end).

Environment facts (2026-11-27): Stack VAEN4OOVDW, plan **HD-CAN-WAF (200 Mbps)**,
expiry 2026-12-20. WAF binary **8.20.04**, Intel **2026.11.26.19**. Node BC54CBOXRC
HEALTHY / HA ACTIVE (CPU≈2.8%, RAM≈74.7%, Disk≈34.6% at baseline). DVWA v1.10, security=Low.
Routing note: Host-less requests to 10.254.252.31 are served by listener **dwvanirajan**;
the assessed DVWA listener is aayushdvwaTest (Host dvwa.aayush-manandhar.com.np).
See `evidences/agent-3/env/listener_routing_notes.md`.

## Batch 1 (immediate — 49 tests)

| ID | Test | Status | Result / Evidence | Remarks |
|---|---|---|---|---|
| WAF-026 | Machine-learning zero-day detection | [x] PP | evidence/agent-3/WAF-026/ | ML/learning module present & enabled; zero-day detection not demonstrable at lab scale (trigger threshold 100k) |
| WAF-070 | Crawler lists: allowed, bad, suspicious | [x] PP | evidence/agent-3/WAF-070/ | Lists configurable & persist; enforcement not observed on traffic (flag F-01) |
| WAF-071 | Bot request rate, burst and track duration | [x] PP | evidence/agent-3/WAF-071/ | Controls exist; 30-request burst not limited (same flag) |
| WAF-072 | Tor traffic handling | [x] PP | evidence/agent-3/WAF-072/ | Action config (DROP etc.) saved; no Tor source available to verify |
| WAF-073 | Anonymous proxy traffic | [x] PP | evidence/agent-3/WAF-072/ | Action config saved; no proxy source available to verify |
| WAF-074 | Bad reputation traffic (Threat Stream) | [x] PP | evidence/agent-3/WAF-074/ | Built-in intel present (2026.11.26.19); no bad-rep source to verify |
| WAF-075 | Advanced bot protection: FINGERPRINT | [x] PP | evidence/agent-3/WAF-075/ | Engine options exist; token/fingerprint setup mapped |
| WAF-076 | Token validation (X-Bot-Token) | [x] PP | evidence/agent-3/WAF-075/ | X-Bot-Token name/location/expiry configured; live validation needs key/mobile SDK |
| WAF-077 | Human verification challenge types | [x] PP | evidence/agent-3/WAF-077/ | CAPTCHA + CRYPTO challenge types configurable |
| WAF-078 | Challenge thresholds and difficulty | [x] PP | evidence/agent-3/WAF-077/ | Thresholds + difficulty 1-10 + failed-action config present |
| WAF-079 | Automated scraping protection (KB 1035) | [x] PP | evidence/agent-3/WAF-079/ | No dedicated UI; tied to suspicious-crawler rate limiting |
| WAF-080 | Brute-force protection on login (KB 1013) | [x] PP | evidence/agent-3/WAF-079/ | No dedicated UI; tied to anomaly error/drop + temp blacklist |
| WAF-081 | TLS fingerprinting (JA3 / JA4) | [x] PP | evidence/agent-3/WAF-081/ | No JA3/JA4 feature found in build; device fingerprint engine exists |
| WAF-083 | Layer 7 flood: controlled rate-limit validation | [x] PP | evidence/agent-3/WAF-083/ | Rate-limit controls exist; flood burst not blocked (flag W01) |
| WAF-084 | Connection handling: limits, keep-alive, timeouts | [x] PP | evidence/agent-3/WAF-083/ | All controls present (max conns, timeouts, keep-alive) |
| WAF-085 | Profile IP blacklist / whitelist prefixes | [x] PP | evidence/agent-3/WAF-085/ | prefixBlacklist/prefixWhitelist persist; blacklisting own IP not enforced live |
| WAF-086 | Geo-fencing by country | [x] PP | evidence/agent-3/WAF-085/ | Country lists configurable; no foreign client to verify |
| WAF-087 | Temporary blacklist duration and tarpit | [x] PP | evidence/agent-3/WAF-083/ | tempBlacklistDuration + tarpit delay/duration config present |
| WAF-091 | IPv6 handling (KB 1014) | [x] PP | evidence/agent-3/WAF-085/ | Enable IPv6 toggle present (off); no IPv6 client |
| WAF-092 | Threat intelligence feed blacklist (Settings > Blacklist) | [x] PP | evidence/agent-3/WAF-092/ | Threat Intel add-feed UI exists; not exercised |
| WAF-093 | Global IP whitelist / blacklist | [x] PP | evidence/agent-3/WAF-085/ | ADC Whitelist/Global Feed pages exist; not traffic-validated |
| WAF-094 | Malicious source protection (edition tiers) | [x] PP | evidence/agent-3/WAF-092/ | Reputation actions exist; tier/licensing not determinable from console |
| WAF-095 | Traffic anomaly: learning Error Rate / Drop Rate | [x] PP | evidence/agent-3/WAF-095/ | Error/Drop-rate learning controls present & configurable |
| WAF-096 | Dedicated DDoS module (separate docs) | [x] NA | evidence/agent-3/WAF-092/ | No DDoS module in this build/UI — treated as absent add-on |
| WAF-114 | Internal antivirus: EICAR | [x] PP | evidence/agent-3/WAF-114/ | INTERNAL mode set; EICAR .txt blocked by extension rule 999001028; EICAR-in-zip passed |
| WAF-116 | Secure upload end-to-end (KB 1008) | [x] P | evidence/agent-3/WAF-114/ | Upload policy + WAF block pages verified end-to-end |
| WAF-118 | SSL offloading and certificate assignment | [x] P | evidence/agent-3/WAF-118/ | Offload enabled; SNI cert serving verified (LetsEncrypt wildcard) |
| WAF-119 | TLS protocol versions | [x] P | evidence/agent-3/WAF-119/ | INTERMEDIATE accepts 1.0-1.3; MODERN blocks 1.0 (min~1.1) |
| WAF-120 | Cipher suite profile: Modern / Intermediate / Old / Custom | [x] P | evidence/agent-3/WAF-120/ | All four profile options exist; behavior verified via version matrix |
| WAF-121 | Invalid certificate handling | [x] PP | evidence/agent-3/WAF-118/ | No invalid cert material; actions config exist |
| WAF-122 | Expired certificate handling | [x] PP | evidence/agent-3/WAF-118/ | No expired cert available to assign |
| WAF-123 | Client certificate authentication | [x] PP | evidence/agent-3/WAF-123/ | Enabled/Optional modes + actions exist; not enabled live |
| WAF-124 | HTTP to HTTPS redirect (KB 1001 / 1020) | [x] PP | evidence/agent-3/WAF-124/ | No default redirect (200); depends on Redirection Rule |
| WAF-125 | Upstream TLS (encrypt traffic to origin) | [x] PP | evidence/agent-3/WAF-125/ | Upstream TLS/cipher config exists; origin is HTTP in lab |
| WAF-126 | HTTPS inspection and decryption (KB 1071/1077) | [x] P | evidence/agent-3/WAF-125/ | SQLi blocked over HTTPS w/ SNI (403); inspection works |
| WAF-127 | OCSP stapling and session settings | [x] PP | evidence/agent-3/WAF-127/ | Stapling toggles + session caching/timeout present (stapling off) |
| WAF-128 | HTTP/2 | [x] PP | evidence/agent-3/WAF-128/ | Enable toggle exists; ALPN h2 not observed after enable |
| WAF-129 | Certificate lifecycle: upload, renew, Let's Encrypt | [x] PP | evidence/agent-3/WAF-118/ | SSL certs resource page + license update page exist; renew not exercised |
| WAF-133 | Security profile management: create, clone, assign, share | [x] PP | evidence/agent-3/WAF-133/ | Create/clone/assign verified; no share control in UI |
| WAF-134 | Application-specific policies (Website vs Web Service vs WebSocket) | [x] P | evidence/agent-3/WAF-134/ | Three app types coexist & assignable; WEBSITE profile created |
| WAF-135 | Learning and Discovery workflow | [x] PP | evidence/agent-3/WAF-135/ | Learning enabled via API (LEARNING ONLY); discovery UI present; no data below threshold |
| WAF-187 | Baseline latency and throughput: direct vs BYPASS | [x] PP | evidence/agent-3/WAF-187/ | HTTP GET avg 16 ms / p95 32 ms; no direct path for comparison |
| WAF-188 | Inspection overhead: RECORD vs MITIGATION | [x] NT | — | Mode-switch A/B deferred (shared WAF) |
| WAF-189 | Overhead of Paranoia level, LibInjection and signature validation | [x] PP | evidence/agent-3/WAF-187/ | Config exists; comparative measurement not run |
| WAF-190 | Rule-count and regex complexity impact | [x] PP | evidence/agent-3/WAF-187/ | Not run (would need rule ramp) |
| WAF-191 | Large request/response and upload performance | [x] P | evidence/agent-3/WAF-191/ | 1 MB POST avg 152 ms |
| WAF-192 | TLS handshake and keep-alive performance | [x] P | evidence/agent-3/WAF-192/ | TLS appconnect avg 22 ms |
| WAF-194 | Concurrency ramp to an agreed ceiling | [x] PP | evidence/agent-3/WAF-187/ | Burst 30 passed; true concurrent ramp tooling unavailable |
| WAF-195 | Configuration deployment under traffic | [x] PP | evidence/agent-3/WAF-187/ | GUI saves deployed w/o outage; some module changes not seen live |

## Batch 2 (needs SSH/server access or infrastructure — 13 tests, do NOT run yet)

| ID | Test | Status | Notes |
|---|---|---|--|
| WAF-082 | Mobile app protection (Anti-BOT Mobile SDK) | [x] NA | SDK/license absent in this build (screenshot evidence) |
| WAF-097 | REST API: baseline and inspection | [x] PP | API listener (AGT3-api) created; CRUD 200/201/204; malformed-JSON rule 999001012 fires; classic SQLi/XSS pass on API listener vs blocked on DVWA listener (find F-07) |
| WAF-103 | User Groups: API authentication | [x] PP | No User Groups UI; Token Authentication (JWT/HMAC) configurable & saves; enforcement not observed on traffic |
| WAF-105 | WebSocket protection | [x] F | WS through WAF → 426 Upgrade Required (origin direct works); no frame inspection possible |
| WAF-108 | API discovery with Swagger upload (positive model) | [x] P | Swagger import → 8 endpoints discovered; wrong-typed & unknown params → WAF 400 |
| WAF-115 | External AV via ICAP | [x] NA | ICAP/c-icap server not deployed; Batch-1 internal AV tested (EICAR zip passed, ext-policy blocked .txt) |
| WAF-148 | Syslog export (KB 1016 / 3010) | [x] NA | No Syslog configuration surface in build 8.20.04 (Integration menu lacks Syslog) |
| WAF-149 | SIEM / SOAR / API integration | [x] PP | Token generate/revoke P; external API calls redirect 302 (login) on tested routes; SIEM downstream absent |
| WAF-153 | Alarms, e-mail notification and webhooks | [x] PP | SMTP & webhook config saved; delivery not confirmed (no conversation at SMTP sink; webhook UI blocked) |
| WAF-179 | Log correlation: client -> WAF -> origin | [x] P | 10 unique X-Test-Id requests traced to origin log with timestamps (API flow); Apache logs unavailable |
| WAF-185 | Syslog / API parity with UI | [x] PP | UI counts usable; external token API + syslog unavailable for parity |
| WAF-186 | Health, error and alarm events | [x] PP | HEALTH/ERROR categories + node status P; full origin down/up sequence not completed (tooling interrupted) |
| WAF-197 | Learning mode resource overhead | [x] PP | LEARNING ONLY on; 50-req load: load avg flat, CPU idle 98%, no material delta; method validated |

## Key findings (summary)
- F-01: Bot/crawler lists, bot rate limits and profile IP-prefix blacklist are configurable and
  persist, but were not observed enforcing on live requests during this session (both listeners).
  Signature MITIGATION works. Recommend manual GUI verification/redeploy before product judgement.
- F-02: Default/no-SNI HTTPS endpoint (dwvanirajan cert) passed a SQLi probe that is blocked on the
  aayush DVWA listener — listener config drift.
- F-03: TLS 1.0/1.1 enabled under default INTERMEDIATE profile (hardening suggestion).
- F-04: Internal AV (INTERNAL) did not block EICAR-in-zip; .txt EICAR blocked by extension policy
  rule 999001028 (AV-specific detection not demonstrated).
- F-05: No HTTP→HTTPS auto-redirect on the listener.
- F-06: No dedicated DDoS module / JA3-JA4 TLS fingerprint feature found in this build.

## Cleanup status (restored at end of session)
- Operational Mode (DEFAULT profiles) = MITIGATION ✓
- Bot protection defaults ✓ (crawler/rate/advanced=NONE/actions=NO_ACTION)
- Learning = LEARNING DISABLED ✓ · GEO/IP lists empty ✓ · AV = DISABLE ✓
- SSL cipher profile = INTERMEDIATE ✓ · HTTP/2 = off ✓
- AGT3- profiles deleted ✓ (AGT3-website-profile, AGT3-clone-of-default)
