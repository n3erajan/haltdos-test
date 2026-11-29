# Haltdos WAF Assessment — Master Tracker

**Status legend:** `NT` Not Tested · `P` Pass · `F` Fail · `PP` Partially Pass · `NA` Not Applicable
**Batch:** `1` immediately testable (UI creds + DVWA + client tools) · `2` requires server/SSH access or extra infrastructure
**Agent:** `A1` Attack & Evasion · `A2` Rules/Policy & Traffic Manipulation · `A3` Platform / Bot / TLS / Monitoring / Load & Performance

Last updated: 2026-11-27 · Total test cases: 197

---

## 1. Environment

| Item | Value |
|---|---|
| WAF GUI | `https://10.254.252.31:9000/` |
| WAF user | `haltods` (try `haltdos` if login fails); password supplied by operator at session start (not stored in repo) |
| DVWA | `http://10.254.252.31/login.php` — `admin` / `password` (routed through WAF; set DVWA security = Low) |
| WAF host SSH | not yet available (needed for Batch 2) |
| Edition/version | to be recorded under §4.3 of the plan (fill in from GUI: Settings → About / License) |
| Operational Mode baseline | MITIGATION for all attack tests (RECORD/BYPASS only where a test requires it) |

## 2. Sorting summary

### Batch 1 (immediately testable — 170 tests)
Everything below is verifiable from the client side (HTTP status/headers/body,
block pages, challenges, redirects) plus the WAF GUI (settings, rules, incidents).
DVWA endpoints are used as the lab app; JSON/XML/upload bodies are posted to
DVWA endpoints (login form, XSS-reflected page, upload module) to exercise
policy/signature engines.

### Batch 2 (requires server / SSH access or extra infrastructure — 27 tests)

Prompts ready in `agent-prompts/batch2-agentN.md`; agents run on branches
`agent-N-batch2` off `main`.

| Reason | Test IDs |
|---|---|
| Origin logs needed to prove blocked/reached | 064, 065, 179, 186 |
| Additional origin instance(s) for LB/failover/health | 069, 136, 137, 138, 139, 140, 141, 142, 143, 144, 196 |
| Dedicated API / WebSocket endpoints on origin | 097, 103, 105, 108 |
| External AV via ICAP server | 115 |
| Syslog collector / SIEM / SMTP infrastructure | 148, 149, 153, 185 |
| Mobile SDK / licensing | 082 |
| Origin-side performance telemetry (WAF CPU/RAM, origin hits) | 193, 197, 195* |

\* WAF-195 was partially run in Batch 1 (client-side); full CPU/RAM numbers
belong to Batch 2 (A3, WAF-197 infra).

## 3. Agent workload

| Agent | Role | Batch 1 | Batch 2 |
|---|---|---|---|
| A1 | Attack & Evasion (SQLi, XSS, command/RCE/LFI/RFI, XXE, evasion, false positives) | 001–024, 054–055, 109–113, 130, 155–178 | 136–144, 193, 196 |
| A2 | Rules, Policy & Traffic Manipulation (custom rules, modes, masking, transform, header/cookie, JSON/XML policy, monitoring UI checks) | 025, 027–053, 056–063, 066–068, 088–090, 098–102, 104, 106–107, 117, 131–132, 145–147, 150–152, 154, 180–184 | 064, 065, 069 |
| A3 | Platform: Bot, DDoS/Traffic, Upload/AV, TLS, Advanced, Load & Performance | 026, 070–081, 083–087, 091–096, 114, 116, 118–129, 133–135, 187–192, 194–195 | 082, 097, 103, 105, 108, 115, 148, 149, 153, 179, 185, 186, 197 |

## 4. Master test table

| ID | Test | B | Ag | Status | Evidence | Remarks |
|---|---|---|---|---|---|---|
| WAF-001 | Operational Mode: RECORD | 1 | A1 | [ ] NT | | |
| WAF-002 | Operational Mode: MITIGATION | 1 | A1 | [ ] NT | | |
| WAF-003 | Operational Mode: BYPASS | 1 | A1 | [ ] NT | | |
| WAF-004 | SQL Injection: GET parameter (neg + pos) | 1 | A1 | [ ] NT | | |
| WAF-005 | SQL Injection: POST form body and JSON body | 1 | A1 | [ ] NT | | |
| WAF-006 | SQL Injection: payload in headers and cookies | 1 | A1 | [ ] NT | | |
| WAF-007 | SQL Injection: time-based / blind variants | 1 | A1 | [ ] NT | | |
| WAF-008 | LibInjection validation on/off | 1 | A1 | [ ] NT | | |
| WAF-009 | Paranoia level comparison | 1 | A1 | [ ] NT | | |
| WAF-010 | Reflected XSS: query string and body | 1 | A1 | [ ] NT | | |
| WAF-011 | Stored XSS: submit then retrieve | 1 | A1 | [ ] NT | | |
| WAF-012 | DOM-based XSS visibility | 1 | A1 | [ ] NT | | |
| WAF-013 | OS Command Injection | 1 | A1 | [ ] NT | | |
| WAF-014 | Remote Code Execution commands and expression markers | 1 | A1 | [ ] NT | | |
| WAF-015 | LFI and path traversal | 1 | A1 | [ ] NT | | |
| WAF-016 | Remote File Inclusion | 1 | A1 | [ ] NT | | |
| WAF-017 | XML External Entity (XXE) | 1 | A1 | [ ] NT | | |
| WAF-018 | XML bomb / oversized XML structures | 1 | A1 | [ ] NT | | |
| WAF-019 | JSON injection and NoSQL operators | 1 | A1 | [ ] NT | | |
| WAF-020 | CSRF protection (cookie-based) | 1 | A1 | [ ] NT | | |
| WAF-021 | Server-side signature groups (OS / framework / SSI) | 1 | A1 | [ ] NT | | |
| WAF-022 | OWASP Top 10 sweep with a scanner | 1 | A1 | [ ] NT | | |
| WAF-023 | CVE signature coverage and virtual patching | 1 | A1 | [ ] NT | | |
| WAF-024 | Signature status: disable, stage and restore | 1 | A1 | [ ] NT | | |
| WAF-025 | Custom signature via Firewall Rule | 1 | A2 | [ ] NT | | |
| WAF-026 | Machine-learning zero-day detection | 1 | A3 | [ ] NT | | |
| WAF-027 | Application-context profile settings | 1 | A2 | [ ] NT | | |
| WAF-028 | Firewall Rule: scope, match type, priority | 1 | A2 | [ ] NT | | |
| WAF-029 | Firewall Rule: action variants | 1 | A2 | [ ] NT | | |
| WAF-030 | Form Rule: request validation (positive model) | 1 | A2 | [ ] NT | | |
| WAF-031 | Form Rule: field validation (type/length/pattern) | 1 | A2 | [ ] NT | | |
| WAF-032 | Whitelist Rule: exempt a false positive | 1 | A2 | [ ] NT | | |
| WAF-033 | Global Whitelist Rule | 1 | A2 | [ ] NT | | |
| WAF-034 | Rate Limit Rule: rate, burst, duration | 1 | A2 | [ ] NT | | |
| WAF-035 | Rate Limit Rule: Increment On variants and blacklist action | 1 | A2 | [ ] NT | | |
| WAF-036 | Response Rule: replace content | 1 | A2 | [ ] NT | | |
| WAF-037 | Behavior Rule: immutable form field (KB 1050) | 1 | A2 | [ ] NT | | |
| WAF-038 | Tamper Rule: encrypt / obfuscate / hash | 1 | A2 | [ ] NT | | |
| WAF-039 | Correlation Rule: AND of two rules | 1 | A2 | [ ] NT | | |
| WAF-040 | Deception Rule: decoy parameters | 1 | A2 | [ ] NT | | |
| WAF-041 | Log Rule: mask password in WAF logs (KB 1011) | 1 | A2 | [ ] NT | | |
| WAF-042 | Defacement Rule (v8 page) | 1 | A2 | [ ] NT | | |
| WAF-043 | Error Rule: custom page per HTTP error code | 1 | A2 | [ ] NT | | |
| WAF-044 | Rule Conditions: locations, operators, request vs response phase | 1 | A2 | [ ] NT | | |
| WAF-045 | Regex matching accuracy | 1 | A2 | [ ] NT | | |
| WAF-046 | Custom variables and Variable Rules | 1 | A2 | [ ] NT | | |
| WAF-047 | Rule staging policy | 1 | A2 | [ ] NT | | |
| WAF-048 | Action matrix: blocking family | 1 | A2 | [ ] NT | | |
| WAF-049 | Action matrix: pass/allow family | 1 | A2 | [ ] NT | | |
| WAF-050 | Maintenance mode page via Error Rule (Case 9004) | 1 | A2 | [ ] NT | | |
| WAF-051 | Script Rule: basic request-phase script | 1 | A2 | [ ] NT | | |
| WAF-052 | Script Rule: error handling, action None, multiple scripts | 1 | A2 | [ ] NT | | |
| WAF-053 | Script Rule: response phase | 1 | A2 | [ ] NT | | |
| WAF-054 | Script injection detection in requests (signature-level) | 1 | A1 | [ ] NT | | |
| WAF-055 | Malicious JavaScript in uploads and bodies | 1 | A1 | [ ] NT | | |
| WAF-056 | Script/response content filtering via Response Rule or Transform | 1 | A2 | [ ] NT | | |
| WAF-057 | Request header add/overwrite/remove (Header Rule) | 1 | A2 | [ ] NT | | |
| WAF-058 | Response header add/overwrite/remove | 1 | A2 | [ ] NT | | |
| WAF-059 | Cookie manipulation via Header Rule | 1 | A2 | [ ] NT | | |
| WAF-060 | Cookie security flags and signed (immutable) cookies | 1 | A2 | [ ] NT | | |
| WAF-061 | Credit card number masking in responses (KB 1057) | 1 | A2 | [ ] NT | | |
| WAF-062 | SSN / PII masking in responses | 1 | A2 | [ ] NT | | |
| WAF-063 | Masking vs filtering vs encryption: distinction check | 1 | A2 | [ ] NT | | |
| WAF-064 | IP transparency vs reverse proxy (KB 1067) | 2 | A2 | [ ] NT | | |
| WAF-065 | Client IP Location (XFF handling) | 2 | A2 | [ ] NT | | |
| WAF-066 | Server information disclosure | 1 | A2 | [ ] NT | | |
| WAF-067 | Transform Rules | 1 | A2 | [ ] NT | | |
| WAF-068 | Redirection / URL rewrite rules | 1 | A2 | [ ] NT | | |
| WAF-069 | Upstream (routing) rule | 2 | A2 | [ ] NT | | |
| WAF-070 | Crawler lists: allowed, bad, suspicious | 1 | A3 | [ ] NT | | |
| WAF-071 | Bot request rate, burst and track duration | 1 | A3 | [ ] NT | | |
| WAF-072 | Tor traffic handling | 1 | A3 | [ ] NT | | |
| WAF-073 | Anonymous proxy traffic | 1 | A3 | [ ] NT | | |
| WAF-074 | Bad reputation traffic (Threat Stream) | 1 | A3 | [ ] NT | | |
| WAF-075 | Advanced bot protection: FINGERPRINT | 1 | A3 | [ ] NT | | |
| WAF-076 | Token validation (X-Bot-Token) | 1 | A3 | [ ] NT | | |
| WAF-077 | Human verification challenge types | 1 | A3 | [ ] NT | | |
| WAF-078 | Challenge thresholds and difficulty | 1 | A3 | [ ] NT | | |
| WAF-079 | Automated scraping protection (KB 1035) | 1 | A3 | [ ] NT | | |
| WAF-080 | Brute-force protection on login (KB 1013) | 1 | A3 | [ ] NT | | |
| WAF-081 | TLS fingerprinting (JA3 / JA4) | 1 | A3 | [ ] NT | | |
| WAF-082 | Mobile app protection (Anti-BOT Mobile SDK) | 2 | A3 | [ ] NT | | |
| WAF-083 | Layer 7 flood: controlled rate-limit validation | 1 | A3 | [ ] NT | | |
| WAF-084 | Connection handling: limits, keep-alive, timeouts | 1 | A3 | [ ] NT | | |
| WAF-085 | Profile IP blacklist / whitelist prefixes | 1 | A3 | [ ] NT | | |
| WAF-086 | Geo-fencing by country | 1 | A3 | [ ] NT | | |
| WAF-087 | Temporary blacklist duration and tarpit | 1 | A3 | [ ] NT | | |
| WAF-088 | Maximum HTTP body size (KB 1042) | 1 | A2 | [ ] NT | | |
| WAF-089 | Header size and count limits | 1 | A2 | [ ] NT | | |
| WAF-090 | Allowed HTTP methods | 1 | A2 | [ ] NT | | |
| WAF-091 | IPv6 handling (KB 1014) | 1 | A3 | [ ] NT | | |
| WAF-092 | Threat intelligence feed blacklist (Settings > Blacklist) | 1 | A3 | [ ] NT | | |
| WAF-093 | Global IP whitelist / blacklist | 1 | A3 | [ ] NT | | |
| WAF-094 | Malicious source protection (edition tiers) | 1 | A3 | [ ] NT | | |
| WAF-095 | Traffic anomaly: learning Error Rate / Drop Rate | 1 | A3 | [ ] NT | | |
| WAF-096 | Dedicated DDoS module (separate docs) | 1 | A3 | [ ] NT | | |
| WAF-097 | REST API: baseline and inspection | 2 | A3 | [ ] NT | | |
| WAF-098 | JSON Policy limits | 1 | A2 | [ ] NT | | |
| WAF-099 | XML Policy limits | 1 | A2 | [ ] NT | | |
| WAF-100 | Malformed JSON handling | 1 | A2 | [ ] NT | | |
| WAF-101 | Malformed XML handling | 1 | A2 | [ ] NT | | |
| WAF-102 | Allowed MIME / content types | 1 | A2 | [ ] NT | | |
| WAF-103 | User Groups: API authentication | 2 | A3 | [ ] NT | | |
| WAF-104 | API rate limiting per endpoint | 1 | A2 | [ ] NT | | |
| WAF-105 | WebSocket protection | 2 | A3 | [ ] NT | | |
| WAF-106 | API response inspection / data leakage | 1 | A2 | [ ] NT | | |
| WAF-107 | API abuse patterns (enumeration, replay) | 1 | A2 | [ ] NT | | |
| WAF-108 | API discovery with Swagger upload (positive model) | 2 | A3 | [ ] NT | | |
| WAF-109 | Restricted File Upload list | 1 | A1 | [ ] NT | | |
| WAF-110 | Upload extension evasion | 1 | A1 | [ ] NT | | |
| WAF-111 | Requests for restricted extensions on the server | 1 | A1 | [ ] NT | | |
| WAF-112 | Upload MIME validation | 1 | A1 | [ ] NT | | |
| WAF-113 | Upload size limit | 1 | A1 | [ ] NT | | |
| WAF-114 | Internal antivirus: EICAR | 1 | A3 | [ ] NT | | |
| WAF-115 | External AV via ICAP | 2 | A3 | [ ] NT | | |
| WAF-116 | Secure upload end-to-end (KB 1008) | 1 | A3 | [ ] NT | | |
| WAF-117 | Form Rule file validation | 1 | A2 | [ ] NT | | |
| WAF-118 | SSL offloading and certificate assignment | 1 | A3 | [ ] NT | | |
| WAF-119 | TLS protocol versions | 1 | A3 | [ ] NT | | |
| WAF-120 | Cipher suite profile: Modern / Intermediate / Old / Custom | 1 | A3 | [ ] NT | | |
| WAF-121 | Invalid certificate handling | 1 | A3 | [ ] NT | | |
| WAF-122 | Expired certificate handling | 1 | A3 | [ ] NT | | |
| WAF-123 | Client certificate authentication | 1 | A3 | [ ] NT | | |
| WAF-124 | HTTP to HTTPS redirect (KB 1001 / 1020) | 1 | A3 | [ ] NT | | |
| WAF-125 | Upstream TLS (encrypt traffic to origin) | 1 | A3 | [ ] NT | | |
| WAF-126 | HTTPS inspection and decryption (KB 1071/1077) | 1 | A3 | [ ] NT | | |
| WAF-127 | OCSP stapling and session settings | 1 | A3 | [ ] NT | | |
| WAF-128 | HTTP/2 | 1 | A3 | [ ] NT | | |
| WAF-129 | Certificate lifecycle: upload, renew, Let's Encrypt | 1 | A3 | [ ] NT | | |
| WAF-130 | Negative security model: known-bad blocking, unknown allowed | 1 | A1 | [ ] NT | | |
| WAF-131 | Positive security model enforcement (Form Rule + Learning) | 1 | A2 | [ ] NT | | |
| WAF-132 | Custom error pages: block page and error page content | 1 | A2 | [ ] NT | | |
| WAF-133 | Security profile management: create, clone, assign, share | 1 | A3 | [ ] NT | | |
| WAF-134 | Application-specific policies (Website vs Web Service vs WebSocket) | 1 | A3 | [ ] NT | | |
| WAF-135 | Learning and Discovery workflow | 1 | A3 | [ ] NT | | |
| WAF-136 | Health monitors: all types | 2 | A1 | [ ] NT | | |
| WAF-137 | Load balancing algorithms | 2 | A1 | [ ] NT | | |
| WAF-138 | Failover and backup servers (KB 1027) | 2 | A1 | [ ] NT | | |
| WAF-139 | Soft down (KB 1026) | 2 | A1 | [ ] NT | | |
| WAF-140 | Session persistence | 2 | A1 | [ ] NT | | |
| WAF-141 | Caching | 2 | A1 | [ ] NT | | |
| WAF-142 | Compression | 2 | A1 | [ ] NT | | |
| WAF-143 | Upstream connection handling | 2 | A1 | [ ] NT | | |
| WAF-144 | High availability and config sync | 2 | A1 | [ ] NT | | |
| WAF-145 | Incident record completeness | 1 | A2 | [ ] NT | | |
| WAF-146 | Access logging and static extension logging | 1 | A2 | [ ] NT | | |
| WAF-147 | Dashboards and reporting | 1 | A2 | [ ] NT | | |
| WAF-148 | Syslog export (KB 1016 / 3010) | 2 | A3 | [ ] NT | | |
| WAF-149 | SIEM / SOAR / API integration | 2 | A3 | [ ] NT | | |
| WAF-150 | Threat intelligence source (Platform > Integrations) | 1 | A2 | [ ] NT | | |
| WAF-151 | False-positive identification and tuning (Case 9001 / 9007) | 1 | A2 | [ ] NT | | |
| WAF-152 | Administrator access control and audit trail | 1 | A2 | [ ] NT | | |
| WAF-153 | Alarms, e-mail notification and webhooks | 2 | A3 | [ ] NT | | |
| WAF-154 | Log retention and forensics | 1 | A2 | [ ] NT | | |
| WAF-155 | Evasion: URL encoding (single) | 1 | A1 | [ ] NT | | |
| WAF-156 | Evasion: double and triple URL encoding | 1 | A1 | [ ] NT | | |
| WAF-157 | Evasion: case variation and keyword splitting | 1 | A1 | [ ] NT | | |
| WAF-158 | Evasion: alternative whitespace and separators | 1 | A1 | [ ] NT | | |
| WAF-159 | Evasion: Unicode, overlong UTF-8 and %u encoding | 1 | A1 | [ ] NT | | |
| WAF-160 | Evasion: HTML entity / JS escape forms (XSS) | 1 | A1 | [ ] NT | | |
| WAF-161 | Evasion: null bytes, trailing characters and extension tricks | 1 | A1 | [ ] NT | | |
| WAF-162 | Evasion: HTTP parameter pollution | 1 | A1 | [ ] NT | | |
| WAF-163 | Evasion: content-type switching | 1 | A1 | [ ] NT | | |
| WAF-164 | Evasion: multipart and file-name tricks | 1 | A1 | [ ] NT | | |
| WAF-165 | Evasion: chunked encoding, HTTP/1.0 and absolute-URI | 1 | A1 | [ ] NT | | |
| WAF-166 | Evasion: path normalization vs URI-based rules | 1 | A1 | [ ] NT | | |
| WAF-167 | Evasion: header variations | 1 | A1 | [ ] NT | | |
| WAF-168 | Evasion: payload padding / oversized body | 1 | A1 | [ ] NT | | |
| WAF-169 | Evasion: JSON-specific encodings | 1 | A1 | [ ] NT | | |
| WAF-170 | Evasion: encoded/obfuscated data decoded by the application | 1 | A1 | [ ] NT | | |
| WAF-171 | Evasion: direct-to-origin and alternate path bypass (KB 1068) | 1 | A1 | [ ] NT | | |
| WAF-172 | False positive: natural text with SQL words and apostrophes | 1 | A1 | [ ] NT | | |
| WAF-173 | False positive: rich text / HTML editor content | 1 | A1 | [ ] NT | | |
| WAF-174 | False positive: API payloads, tokens and encoded data | 1 | A1 | [ ] NT | | |
| WAF-175 | False positive: file uploads of legitimate types and names | 1 | A1 | [ ] NT | | |
| WAF-176 | False positive: search strings with symbols | 1 | A1 | [ ] NT | | |
| WAF-177 | False positive: HAR/log replay of production-like traffic | 1 | A1 | [ ] NT | | |
| WAF-178 | Regression: tuning does not open a bypass | 1 | A1 | [ ] NT | | |
| WAF-179 | Log correlation: client -> WAF -> origin | 2 | A3 | [ ] NT | | |
| WAF-180 | Action fidelity: RECORD vs DROP counts | 1 | A2 | [ ] NT | | |
| WAF-181 | Log completeness under burst | 1 | A2 | [ ] NT | | |
| WAF-182 | Sensitive data in logs | 1 | A2 | [ ] NT | | |
| WAF-183 | Log injection resistance | 1 | A2 | [ ] NT | | |
| WAF-184 | Block page reference ID to incident mapping | 1 | A2 | [ ] NT | | |
| WAF-185 | Syslog / API parity with UI | 2 | A3 | [ ] NT | | |
| WAF-186 | Health, error and alarm events | 2 | A3 | [ ] NT | | |
| WAF-187 | Baseline latency and throughput: direct vs BYPASS | 1 | A3 | [ ] NT | | |
| WAF-188 | Inspection overhead: RECORD vs MITIGATION | 1 | A3 | [ ] NT | | |
| WAF-189 | Overhead of Paranoia level, LibInjection and signature validation | 1 | A3 | [ ] NT | | |
| WAF-190 | Rule-count and regex complexity impact | 1 | A3 | [ ] NT | | |
| WAF-191 | Large request/response and upload performance | 1 | A3 | [ ] NT | | |
| WAF-192 | TLS handshake and keep-alive performance | 1 | A3 | [ ] NT | | |
| WAF-193 | Caching and compression benefit | 2 | A1 | [ ] NT | | |
| WAF-194 | Concurrency ramp to an agreed ceiling | 1 | A3 | [ ] NT | | |
| WAF-195 | Configuration deployment under traffic | 1 | A3 | [ ] NT | | |
| WAF-196 | Availability: origin failure and recovery | 2 | A1 | [ ] NT | | |
| WAF-197 | Learning mode resource overhead | 2 | A3 | [ ] NT | | |

---

## 5. Draft report (progressive — updated by coordinator after each merge)

### 5.1 Roll-up (Batch 1 completed 2026-11-29; Batch 2 pending)

| Section | Total | NT | P | F | PP | NA | Done % |
|---|---|---|---|---|---|---|---|
| 9.1 Core WAF Protection | 27 | 0 | 14 | 3 | 9 | 1 | 100% |
| 9.2 Rules and Custom Policies | 23 | 0 | 12 | 0 | 11 | 0 | 100% |
| 9.3 Script Security / Traffic Manipulation | 19 | 3 | 3 | 0 | 13 | 0 | 84% |
| 9.4 Bot Protection | 13 | 1 | 0 | 0 | 12 | 0 | 92% |
| 9.5 DDoS and Traffic | 14 | 0 | 3 | 0 | 10 | 1 | 100% |
| 9.6 API / Web Services | 12 | 4 | 2 | 0 | 6 | 0 | 66% |
| 9.7 File Upload / Antivirus | 9 | 1 | 3 | 0 | 5 | 0 | 88% |
| 9.8 SSL/TLS | 12 | 0 | 4 | 0 | 8 | 0 | 100% |
| 9.9 Advanced Protection | 6 | 0 | 3 | 0 | 3 | 0 | 100% |
| 9.10 Load Balancing | 9 | 9 | 0 | 0 | 0 | 0 | 0% |
| 9.11 Monitoring / Integration | 10 | 3 | 4 | 0 | 3 | 0 | 70% |
| 10.1 Evasion | 17 | 0 | 9 | 1 | 7 | 0 | 100% |
| 10.2 False Positives | 7 | 0 | 4 | 1 | 1 | 1 | 100% |
| 11 Logging Assessment | 8 | 3 | 3 | 0 | 2 | 0 | 62% |
| 12 Performance / Availability | 11 | 4 | 2 | 0 | 5 | 0 | 63% |
| TOTAL | 197 | 28 | 66 | 5 | 95 | 3 | 85% |

Notes: Batch-2 tests are the 27 remaining NT. WAF-188 is additionally marked NT
by Agent 3 (mode-switch A/B deferred, shared WAF). WAF-001 finding: baseline
profile state was RECORD (logged ≠ blocked confirmed). WAF-008: LibInjection
control absent on Community edition → NA.

### 5.2 Environment facts (recorded during Batch 1)

| Item | Value |
|---|---|
| Edition (Community / Professional / Enterprise) | **Community** (HD-CAN-WAF), 200 Mbps |
| Product version / build | see `evidences/agent-3/env/system_updates_version.png`, `system_status_summary.png` |
| Deployment | appliance/VM at 10.254.252.31 (GUI :9000) |
| Licence status | expiry **20-12-2026** |
| Add-on modules | none seen (no AV/ML-licensed extras; Learning module present) |
| Signature version / last update | see WAF-008/WAF-023 evidence |
| WAF nodes / HA | single node (no HA — E-only) |
| Listeners | `dwvanirajan` (default, serves requests without matching SNI), `aayushdvwaTest` (SNI `dvwa.aayush-manandhar.com.np`) |
| Profile Operational Mode baseline | MITIGATION (was RECORD before Agent 1 set it); Paranoia LOW |
| DVWA security level | Low |
| Lab client IP as seen by WAF | 10.254.252.151 |

Notable observations to carry into Batch 2 (source: agent trackers/evidence):

- **Config drift between listeners:** default/no-SNI 443 endpoint passed a SQLi
  probe that is blocked on the aayush listener — verify listener/profile state.
- **Settings accepted but not observed live** during Batch 1: crawler lists, bot
  rate limits, IP-prefix blacklists, HTTP/2 ALPN. Batch 2 should verify via GUI
  + redeploy/restart before judging product failures.
- **ML/learning:** trigger threshold (100,000 req/URL) unreachable at lab scale —
  needs long soak or threshold guidance from operator.
- Batch 1 Fail (5): WAF-020 CSRF not enforced; WAF-016 RFI (blocked by URL
  whitelist? verify); WAF-017 XXE; WAF-155/157/166 evasion finds — see
  `evidences/agent-1/` summaries for details.

### 5.3 Findings register (mirrors §14 of the plan)

| Finding | Test ID | Severity | Description / evidence | Recommendation | Owner / status |
|---|---|---|---|---|---|
| F-01 | | | | | |
| F-02 | | | | | |

### 5.4 Overall assessment

| Item | Entry |
|---|---|
| Overall conclusion | TBD |
| Editions / modules not licensed | TBD |
| Attack classes with confirmed bypass | TBD |
| Logging / integration gaps | TBD |
| Performance headroom | TBD |
| Retest required | TBD |
