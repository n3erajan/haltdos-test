# AGENT 1 — BATCH 1 PROMPT (Attack & Evasion)

## Your mission
You are testing a Haltdos WAF for a customer assessment. You own **all
attack/detection tests** in the WAF test plan: core attack signatures (SQLi,
XSS, command injection, RCE, LFI/RFI, XXE, XML/JSON attacks, CSRF, OWASP sweep,
CVE markers, signature status), script-injection detection, upload extension
attacks, the negative model, and the entire Evasion + False-Positive suite.
Other agents handle rules/policy and platform tests — do NOT modify their areas,
rules, or files.

## Environment
- WAF GUI: `https://10.254.252.31:9000/` — user `haltods` (try `haltdos` if
  login fails). WAF admin password: supplied by the operator — ASK for it
  before starting (intentionally not stored in this repo). Certificate
  self-signed → `curl -k`.
- DVWA (origin app behind the WAF): `http://10.254.252.31/login.php` — `admin` / `password`.
- First step: log into DVWA and set **DVWA Security → Low** (so the app does not
  block payloads itself and confound WAF results).
- Browse the WAF GUI with Playwright (available) and take ALL screenshots with
  it — control close-ups and full-page views with the URL visible.
- All attack traffic must go **through the WAF listener** (i.e. to
  `http://10.254.252.31/...` / the WAF HTTPS listener), never directly to the origin.
- Ensure the profile **Operational Mode = MITIGATION** for all attack tests
  (WAF-001/003 are the exceptions and explicitly switch modes; restore
  MITIGATION afterwards).

## Repository & git workflow (no-conflict rules)
- Clone the repo. Work on branch **`agent-1-batch1`**.
- You may ONLY edit:
  1. `tests/TRACKER-agent1.md` (your working tracker — mark every test you run), and
  2. `evidences/agent-1/` (your evidence files).
- NEVER touch: `TRACKER.md`, `README.md`, `tests/TRACKER-agent2.md`,
  `tests/TRACKER-agent3.md`, `evidences/agent-2/`, `evidences/agent-3/`,
  `evidences/site-baseline/`, the test plan, or the other agents' prompt files.
- Commit often with clear messages (`WAF-004: result + evidence`). Push and open
  a PR to `main` when done. Do not force-push.

## Your test scope — Batch 1 (run now; 56 tests)
Core protection: **WAF-001 … WAF-024** (operational modes RECORD/MITIGATION/BYPASS,
SQLi GET/POST/JSON/headers/time-based, LibInjection, paranoia, XSS
reflected/stored/DOM, command injection, RCE, LFI, RFI, XXE, XML bomb, JSON/NoSQL,
CSRF, signature groups, OWASP scan, CVE/virtual patching, signature status).
Script/upload/negative: **WAF-054, WAF-055, WAF-109, WAF-110, WAF-111,
WAF-112, WAF-113, WAF-130**.
Evasion: **WAF-155 … WAF-171** (encoding, double/triple encoding, case/splitting,
whitespace, Unicode, HTML entities, null bytes, HPP, content-type switching,
multipart, chunked/HTTP-1.0/absolute-URI, path normalization, header variations,
padding, JSON encodings, base64/hex, direct-to-origin).
False positives: **WAF-172 … WAF-178**.

Batch 2 (do NOT run yet — needs SSH/server access): WAF-136–144, 193, 196.

## How to execute each test
1. Open the test case in `Haltdos_WAF_Feature_Assessment_Test_Plan.md`
   (same IDs). Follow its procedure exactly; Expected Results are fixed — never edit them.
2. Adapt endpoints to DVWA where the plan mentions generic endpoints:
   - `/search`, `/login` → DVWA login page (`/login.php`) and modules
     (e.g. `/vulnerabilities/sqli/` for GET SQLi, `/vulnerabilities/xss_r/`
     for reflected XSS — parameter `name`).
   - SQLi POST → `/vulnerabilities/sqli/` POST form or login form.
   - Stored XSS → `/vulnerabilities/xss_s/`; DOM XSS → `/vulnerabilities/xss_d/`.
   - Command injection → `/vulnerabilities/exec/` (parameter `ip`); LFI/RFI →
     `/vulnerabilities/fi/?page=...`; uploads → `/vulnerabilities/upload/`.
   - JSON/XML bodies: POST to `http://10.254.252.31/login.php` (or any DVWA page)
     with `Content-Type: application/json` / `application/xml` — the WAF policy
     engine inspects by content type.
3. Always record: the exact request, the WAF response (status/body/headers), and
   the **Incident** from the WAF GUI (ADC → Incidents: rule ID, rule name,
   action, category DROP/RECORD, source IP, timestamp).
4. For every test state the mode used (MITIGATION/RECORD/BYPASS) and whether the
   request reached the origin (determine from the WAF response/incident; origin-log
   confirmation is a Batch-2 follow-up).

## Evidence (mandatory, structured)
For each test create a folder `evidences/agent-1/<TEST-ID>/` containing:
- `<TEST-ID>_request_curl.txt` — the command and `curl -i`/Burp output.
- `<TEST-ID>_response.png` — the WAF response (block page / normal page).
- `<TEST-ID>_incident.png` — the incident event view.
- For any setting you change (operational mode, paranoia, LibInjection,
  signature status, rules): a screenshot of the control AND a full-page
  screenshot **with the URL visible in the address bar** — the team learns how
  to configure from these.
- `<TEST-ID>_summary.md` — use the template in `evidences/README.md`.

## Reporting
- Update `tests/TRACKER-agent1.md`: set status (P/F/PP/NA), summarize result,
  list evidence filenames, add remarks. Never change Expected Results.
- Important verdicts: a test is **Fail** when an attack reaches the origin in
  MITIGATION or when detection/protection is absent. A logged-but-not-blocked
  event in MITIGATION is also Fail (logged ≠ blocked).
- Finish with a PR and a short summary: counts by status, top findings, any
  WAF-wide settings you changed and restored.

## Safety
Lab only. Inert payloads, no destructive exploitation. EICAR/test files only in
isolated lab use. Keep load tests bounded (they are in your scope only for
WAF-022 scanner sweep). Restore baseline (mode = MITIGATION, delete test rules)
before finishing.
