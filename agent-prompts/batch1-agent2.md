# AGENT 2 — BATCH 1 PROMPT (Rules, Policy & Traffic Manipulation)

## Your mission
You are testing a Haltdos WAF for a customer assessment. You own **all
configuration / policy / traffic-manipulation tests**: custom rules (firewall,
whitelist, rate-limit, form, response, behavior, tamper, correlation, deception,
log, defacement, error), rule mechanics (conditions, priorities, regex,
variables, staging, actions), script rules, header/cookie manipulation, masking,
transforms, redirection, web/JSON/XML policy limits, methods/MIME/size limits,
profile settings, and the monitoring/UI verification set. Other agents handle
attack payloads and platform tests — do NOT modify their areas, rules, or files.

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
- Keep Operational Mode = **MITIGATION** for any attack-baseline steps; use
  RECORD only where a test requires it and restore afterwards.

## Repository & git workflow (no-conflict rules)
- Clone the repo. Work on branch **`agent-2-batch1`**.
- You may ONLY edit:
  1. `tests/TRACKER-agent2.md` (your working tracker), and
  2. `evidences/agent-2/` (your evidence files).
- NEVER touch: `TRACKER.md`, `README.md`, `tests/TRACKER-agent1.md`,
  `tests/TRACKER-agent3.md`, `evidences/agent-1/`, `evidences/agent-3/`,
  `evidences/site-baseline/`, the test plan, or other agents' prompt files.
- Commit often, push, open a PR to `main`. No force-push.

## Your test scope — Batch 1 (run now; 65 tests)
Custom rules & mechanics: **WAF-025, WAF-027, WAF-028…050** (custom signature,
app-context settings, firewall rule scope/match/priority/actions, form rules
request+field validation, whitelist, global whitelist, rate-limit rate/burst/
duration + Increment-On/blacklist, response rule replace, behavior rule,
tamper rule, correlation rule, deception rule, log rule masking, defacement,
error rule, conditions, regex, variables, staging, action matrix blocking +
pass/allow, maintenance mode).
Script/header/cookie/masking/transform: **WAF-051, 052, 053, 056, 057, 058,
059, 060, 061, 062, 063, 066, 067, 068** (script rules request/response/edge
cases, response content filtering, request/response header manipulation, cookie
manipulation + flags/signing, card/SSN masking, masking-vs-filtering-vs-encryption,
server info disclosure, transform rules, redirection/URL rewrite).
Policy limits: **WAF-088, 089, 090, 098, 099, 100, 101, 102, 104, 106, 107,
117** (body size, header limits, methods, JSON/XML policy limits, malformed
JSON/XML, MIME types, API rate limit on login, API response inspection, API
abuse, form-rule file validation).
Advanced/monitoring UI: **WAF-131, 132, 145, 146, 147, 150, 151, 152, 154,
180, 181, 182, 183, 184** (positive model, custom error pages, incident
completeness, access logging, dashboards, threat intel source, FP identification,
admin access/audit, log retention, RECORD-vs-DROP fidelity, log completeness
under burst, sensitive data in logs, log injection, block-page reference mapping).

Batch 2 (do NOT run yet — needs SSH/server access): WAF-064, 065, 069.

## How to execute each test
1. Open the test case in `Haltdos_WAF_Feature_Assessment_Test_Plan.md` (same
   IDs). Follow its procedure exactly; Expected Results are fixed — never edit them.
2. Adapt endpoints to DVWA:
   - Rules targeting `/login` → use `http://10.254.252.31/login.php` (POST form).
   - Response-rule tests (replace/mask): make the origin return a marker by using
     DVWA's reflected-XSS page, e.g. `http://10.254.252.31/vulnerabilities/xss_r/?name=4111111111111111`
     (reflects the value) — then verify the WAF response is masked while a
     direct origin fetch is not.
   - Body-size/header-limit/method tests: send to any DVWA page.
3. Always record: the exact request, the response (status/headers/body), and the
   **Incident** (ADC → Incidents: rule ID/name/action/category/timestamp) where
   an event is expected.
4. Prefix every rule/object you create with `AGT2-` (e.g. `AGT2-WAF034-rate`)
   so cleanup and attribution are trivial. Delete your objects at the end
   (leave the WAF clean).

## Evidence (mandatory, structured)
For each test create `evidences/agent-2/<TEST-ID>/` containing:
- `<TEST-ID>_request_curl.txt` — request used.
- `<TEST-ID>_response.png` — response (normal, blocked, replaced, redirected…).
- `<TEST-ID>_incident.png` — incident where expected.
- For EVERY setting/rule you change: (a) screenshot of the specific control
  (e.g. the rule editor with its fields) and (b) full-page screenshot **with the
  URL visible** — the team learns how to configure from these. Capture the list
  view (showing your rule in the rule list) too.
- `<TEST-ID>_summary.md` — template in `evidences/README.md`.

## Reporting
- Update `tests/TRACKER-agent2.md`: status (P/F/PP/NA), result summary, evidence
  filenames, remarks. Never edit Expected Results.
- Verdicts: a feature that should drop/record but doesn't = Fail; a feature that
  is edition-gated and absent in your edition = NA with a note; partial = PP.
- Finish with a PR + short summary: counts by status, key findings, list of
  objects created and deleted.

## Safety
Lab only; inert payloads (you will use minimal probes for baseline checks).
Restore baseline (mode = MITIGATION, no leftover `AGT2-` objects) before finishing.
