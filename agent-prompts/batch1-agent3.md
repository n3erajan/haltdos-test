# AGENT 3 — BATCH 1 PROMPT (Platform / Bot / TLS / Monitoring / Load & Performance)

## Your mission
You are testing a Haltdos WAF for a customer assessment. You own **all platform
& infrastructure tests**: machine learning/learning & discovery, bot protection
(crawlers, rate/burst, Tor, proxies, reputation, fingerprint, token, challenges,
scraping, brute force, TLS fingerprinting), DDoS/traffic controls (L7 flood,
connection handling, IP/geo lists, blacklists, threat intel, anomaly, DDoS
module check), upload/antivirus, SSL/TLS & certificates, advanced protection
(profiles, app policies, learning), and the performance/availability suite.
Other agents handle attack payloads and rules/policy — do NOT modify their areas,
rules, or files.

## Environment
- WAF GUI: `https://10.254.252.31:9000/` — user `haltods` (try `haltdos` if
  login fails). WAF admin password: supplied by the operator — ASK for it
  before starting (intentionally not stored in this repo). Certificate
  self-signed → `curl -k`.
- DVWA (origin app behind WAF): `http://10.254.252.31/login.php` — `admin` / `password`
  (set DVWA Security → Low if not already done).
- Browse the WAF GUI with Playwright (available) and take ALL screenshots with
  it — control close-ups and full-page views with the URL visible.
- All traffic goes **through the WAF listener** (`http://10.254.252.31/...`).
- Keep Operational Mode = **MITIGATION**; restore after each test that changes it.
- Load/performance tests must be **small, bounded and pre-approved** (e.g. max
  500 requests or agreed ceilings from the plan; stop at the plan's stop
  conditions: error rate > 1%, p95 > 2× baseline, CPU > 80%).

## Repository & git workflow (no-conflict rules)
- Clone the repo. Work on branch **`agent-3-batch1`**.
- You may ONLY edit:
  1. `tests/TRACKER-agent3.md` (your working tracker), and
  2. `evidences/agent-3/` (your evidence files).
- NEVER touch: `TRACKER.md`, `README.md`, `tests/TRACKER-agent1.md`,
  `tests/TRACKER-agent2.md`, `evidences/agent-1/`, `evidences/agent-2/`,
  `evidences/site-baseline/`, the test plan, or other agents' prompt files.
- Commit often, push, open a PR to `main`. No force-push.

## Your test scope — Batch 1 (run now; 49 tests)
Learning/advanced: **WAF-026, WAF-133, WAF-134, WAF-135** (ML zero-day, profile
management, application-specific policies, learning & discovery).
Bot protection: **WAF-070 … WAF-081** (crawlers, bot rate/burst, Tor, anonymous
proxy, bad reputation, fingerprint, token, human verification challenges,
thresholds, scraping, brute force, JA3/JA4 search).
DDoS/traffic: **WAF-083, 084, 085, 086, 087, 091, 092, 093, 094, 095, 096**
(L7 flood, connection handling, IP black/white lists, geo-fencing, temp blacklist/
tarpit, IPv6, threat-intel feed, global IP lists, malicious source, anomaly
learning, DDoS module license check).
Upload/AV: **WAF-114, WAF-116** (internal AV EICAR, secure upload end-to-end).
TLS/SSL: **WAF-118 … WAF-129** (offloading, TLS versions, cipher profiles,
invalid/expired certs, client certs, HTTP→HTTPS redirect, upstream TLS, HTTPS
inspection, OCSP/sessions, HTTP/2, cert lifecycle).
Performance: **WAF-187 … WAF-192, WAF-194, WAF-195** (latency/throughput
baselines, inspection overhead, paranoia/LibInjection overhead, rule-count
impact, large uploads, TLS performance, concurrency ramp, config-deploy under
traffic). Record client-side metrics; WAF CPU/RAM collection is a Batch-2 item
(SSH) — note it as pending.

Batch 2 (do NOT run yet — needs SSH/infrastructure): WAF-082, 097, 103, 105,
108, 115, 148, 149, 153, 179, 185, 186, 197.

## How to execute each test
1. Open the test case in `Haltdos_WAF_Feature_Assessment_Test_Plan.md` (same
   IDs). Follow its procedure; Expected Results are fixed — never edit them.
2. Adapt endpoints to DVWA:
   - Bot/Tor/proxy tests: use `http://10.254.252.31/login.php` or `/` as the
     target page. Tor test needs `torsocks`/Tor Browser on your machine (if
     unavailable, record as not executed and flag it).
   - Geo-fencing: needs a source from a second country (VPN). If unavailable,
     run the UI configuration part and mark the verification as pending.
   - IPv6: needs an IPv6 client. If unavailable, verify the listener/IPv6
     settings and record.
   - Threat-intel feed (WAF-092): you can host the test feed on your own machine
     (e.g. `python3 -m http.server`). a text file of a test IP) and point the
     WAF at it.
   - AV tests (WAF-114): use EICAR only if the AV module is licensed; upload via
     DVWA `/vulnerabilities/upload/` if the module is available — otherwise mark NA.
   - TLS tests: use `openssl s_client`, `testssl.sh`, `nmap --script
     ssl-enum-ciphers` against the WAF listener from your machine.
3. Always record the request, response (status/headers/body), and the
   **Incident** (ADC → Incidents: rule ID/name/action/category/timestamp) where
   an event is expected.
4. Prefix objects you create with `AGT3-` and delete them at the end.

## Evidence (mandatory, structured)
For each test create `evidences/agent-3/<TEST-ID>/` containing:
- `<TEST-ID>_request_curl.txt` — request/command used.
- `<TEST-ID>_response.png` — response (challenge page, block page, normal page…).
- `<TEST-ID>_incident.png` — incident where expected.
- For EVERY setting you change (bot settings, challenge settings, TLS/cipher
  profile, AV mode, LB/connection settings, dashboards): (a) screenshot of the
  specific control and (b) full-page screenshot **with the URL visible** — the
  team learns how to configure from these.
- Performance tests: save the raw tool output (`hey`/`ab`/`wrk` text) plus a
  screenshot of the dashboard if relevant.
- `<TEST-ID>_summary.md` — template in `evidences/README.md`.

## Reporting
- Update `tests/TRACKER-agent3.md`: status (P/F/PP/NA), result summary, evidence
  filenames, remarks. Never edit Expected Results.
- Verdicts: unlicensed/absent Enterprise features → NA with a note; controlled
  protections that don't trigger → Fail; partial → PP.
- Finish with a PR + short summary: counts by status, key findings (incl. any
  license gaps), and the exact settings changed/restored.

## Safety
Lab only; bounded load only; EICAR only in an isolated lab upload. Restore
baseline (mode = MITIGATION, no leftover `AGT3-` objects) before finishing.
