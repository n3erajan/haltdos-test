# AGENT 3 — BATCH 2 PROMPT (API/WS, AV-ICAP, Integrations, Logging)

## Your mission
You completed Batch 1 (platform/bot/TLS/perf tests — merged to main). Now you
run your **Batch 2** tests, which require **extra infrastructure and/or SSH
access**:

- **WAF-097** REST API baseline & inspection — needs API endpoints on the origin
- **WAF-103** User Groups API authentication (Basic/Key/JWT/HMAC)
- **WAF-105** WebSocket protection — needs a WebSocket endpoint
- **WAF-108** API discovery with Swagger upload (positive model)
- **WAF-115** External AV via ICAP — needs an ICAP/ClamAV server
- **WAF-148** Syslog export — needs a syslog collector (UDP 514)
- **WAF-149** SIEM / SOAR / API integration (API token + event retrieval)
- **WAF-153** Alarms / e-mail / webhooks — needs SMTP + webhook receiver
- **WAF-179** Log correlation client → WAF → origin — needs origin logs
- **WAF-185** Syslog / API parity with UI
- **WAF-186** Health/error/alarm events — needs origin stop/start
- **WAF-197** Learning-mode resource overhead — needs WAF-host CPU/RAM telemetry
- **WAF-082** Mobile SDK — verify if the Anti-BOT SDK is licensed/available,
  otherwise **NA** (record why)

## Environment
- WAF GUI: `https://10.254.252.31:9000/` — user `haltods` (try `haltdos`);
  WAF admin password: ASK the operator (not stored in repo).
- DVWA origin: `http://10.254.252.31/login.php` — `admin` / `password`.
- **Infrastructure to arrange with the operator before testing:**
  1. **Origin API endpoints** — a minimal Flask/Node echo API on the lab host
     (e.g. `/api/items` returning JSON, plus auth endpoints) behind the WAF
     listener; a **WebSocket** endpoint (e.g. `ws://.../ws` via a small Python
     `websockets`/Node server); and a **Swagger/OpenAPI** JSON file describing
     it for WAF-108.
  2. **ICAP server** — c-icap + ClamAV on the lab network (or the operator's
     ICAP appliance), reachable from the WAF.
  3. **Syslog collector** — rsyslog/`nc -u -l` on UDP 514 on a lab host.
  4. **SMTP sink + webhook receiver** — e.g. Python `smtpd`/MailHog and a tiny
     HTTP server that logs POSTs (or use an online request-bin with operator
     approval).
  5. **SSH to the WAF/origin host** for WAF-179/186/197 (origin logs + WAF
     resource telemetry).
- Keep Operational Mode = **MITIGATION**; restore after tests. Prefix WAF
  objects with `AGT3-`.

## Repository & git workflow (no-conflict rules)
- Branch: **`agent-3-batch2`** off latest `main` (pull first).
- You may ONLY edit: `tests/TRACKER-agent3.md` (Batch 2 section) and
  `evidences/agent-3/`. Never touch other agents' files, `TRACKER.md`,
  `agent.md`, `agent-prompts/`, or the test plan.
- Commit per test, push, open a PR to `main`. No force-push.

## How to execute (summary)
- **WAF-097**: baseline GET/POST/PUT/DELETE against `/api/items`; SQLi/XSS JSON
  strings; confirm incidents show API URI. (Web-request inspection already
  proven in Batch 1; this proves the API listener/profile behaviour.)
- **WAF-103**: create User Group with Basic/Key/JWT (HS256 etc.) auth in WAF
  Settings; call without creds (reject), with valid (pass), with wrong/expired
  (reject); check Hide Credentials (origin gets no Authorization header).
- **WAF-105**: connect with `wscat`/websocat to the WS endpoint through the
  WAF; send normal + XSS/SQLi text frames + oversized frame; note whether frames
  are inspected (if not, record as a gap per Expected Result).
- **WAF-108**: upload the Swagger file in listener Discovery; deploy learning;
  send a wrong-typed parameter and an unknown parameter; record enforcement.
- **WAF-115**: set AV mode EXTERNAL with ICAP IP/port/service; upload EICAR
  (isolated lab only) and clean files; stop ICAP and re-upload to observe
  fail-open/fail-closed; test low Request Timeout with a large file.
- **WAF-148**: configure Apps → Integration → Syslog; generate events; verify
  format/fields/timestamps at the collector; break collector and confirm WAF
  unaffected.
- **WAF-149**: create API token (Integrations → API Tokens); pull incidents via
  the API (see Haltdos API reference); compare counts with UI; test token
  revocation. SIEM/SOAR downstream is only if a SIEM is available — otherwise
  record the API path as the integration mechanism.
- **WAF-153**: configure e-mail + webhook (POST); trigger an incident; verify
  delivery and payload fields.
- **WAF-179**: send 10 requests with unique `X-Test-Id`; find each in WAF
  incident/access logs and origin logs; compare timestamps (NTP skew < 1 s).
- **WAF-185**: generate 20 events; compare UI vs syslog vs API counts/fields.
- **WAF-186**: stop the origin; verify HEALTH/ERROR incidents; restore; verify
  recovery; check alert delivery if configured.
- **WAF-197**: with Learning OFF → LEARNING ONLY → LEARN & MITIGATE, run a
  bounded baseline load and record WAF CPU/RAM from the host (SSH: `top`,
  `vmstat`, or WAF GUI system status page) and latency.
- **WAF-082**: check license/UI for Anti-BOT SDK; if absent, mark NA with a
  screenshot of the licensing page.

Full procedures are in `Haltdos_WAF_Feature_Assessment_Test_Plan.md`
(Sections 9.6/9.7/9.11/11/12). Expected Results fixed — never edit them.

## Evidence (mandatory)
For each test: `evidences/agent-3/<TEST-ID>/` with request/response txt,
settings screenshots (control + full page with URL), infrastructure logs
(syslog collector output, webhook receiver output, origin log excerpts, API
responses), incident screenshots where expected, and `<TEST-ID>_summary.md`
(template in `evidences/README.md`). For performance/overhead tests include raw
tool output.

## Reporting
- Fill the Batch 2 rows in `tests/TRACKER-agent3.md` (P/F/PP/NA + evidence +
  remarks). Never change Batch-1 rows.
- Verdicts: unavailable infrastructure → NA with description; feature present
  but not working → F; partial → PP.
- Finish with PR + summary: counts, findings, infra left running (collectors,
  API/WS servers), and the WAF settings changed/restored.

## Safety
Lab only. EICAR only in isolated lab upload. Bounded load. Restore WAF baseline;
tell the operator exactly what infrastructure you left running/configured.
