# AGENT 2 — BATCH 2 PROMPT (IP Transparency & Upstream Routing)

## Your mission
You completed Batch 1 (rules/policy/traffic tests, 65 tests — merged to main).
Now you run your **Batch 2** tests, which require **server/SSH access** and
**origin-side logs** to prove what the origin actually receives:

- **WAF-064** IP transparency vs reverse proxy (KB 1067)
- **WAF-065** Client IP Location / XFF handling
- **WAF-069** Upstream (routing) rule to a second server group

## Environment
- WAF GUI: `https://10.254.252.31:9000/` — user `haltods` (try `haltdos`);
  WAF admin password: ASK the operator (not stored in repo).
- DVWA origin: `http://10.254.252.31/login.php` — `admin` / `password`.
- **SSH to the origin/WAF host is REQUIRED** so you can inspect the origin's
  access log (to see the source IP the WAF forwards, and which server group
  served a request). Ask the operator for host/user + credentials, and which
  origin log file to read (e.g. Apache/DVWA access log or an echo endpoint).
- For WAF-069 you need a **second server group**: stand up a small echo/health
  server (with the operator's approval — e.g. `python3 -m http.server` on
  another port or a tiny Flask app) and configure it as a second server group in
  the WAF listener.
- Keep Operational Mode = **MITIGATION**; restore after tests. Prefix WAF
  objects with `AGT2-`.

## Repository & git workflow (no-conflict rules)
- Branch: **`agent-2-batch2`** off latest `main` (pull first).
- You may ONLY edit: `tests/TRACKER-agent2.md` (Batch 2 section) and
  `evidences/agent-2/`. Never touch other agents' files, `TRACKER.md`,
  `agent.md`, `agent-prompts/`, or the test plan.
- Commit per test, push, open a PR to `main`. No force-push.

## How to execute

### WAF-064 — IP transparency vs reverse proxy
1. Record how the listener is currently set (Reverse Proxy vs IP Transparency)
   in the operational settings GUI.
2. In Reverse Proxy mode, send requests from a known client IP and read the
   origin log: it should show the **WAF IP** (10.254.252.31), not the client.
3. Switch Operational Mode to **IP Transparency**, deploy, repeat: the origin
   log should show the **real client IP** (e.g. 10.254.252.151).
4. Confirm the application still works (return path).
5. Screenshot the operational-setting control + full page with URL.

### WAF-065 — Client IP Location (XFF handling)
1. With Client IP Location = SRC-IP: send a request with `X-Forwarded-For:
   203.0.113.9` and record the incident source IP.
2. Switch Client IP Location to X-FORWARDED-FOR and repeat.
3. Test spoofed XFF from an untrusted client and note exposure.
4. Repeat the IP-blacklist check with each setting (does a blacklisted XFF
   value get enforced?).
5. Record which setting the origin sees in its log (origin log is the ground
   truth).

### WAF-069 — Upstream (routing) rule
1. Create the second server group (echo server) and an Upstream Rule: URL
   contains `/API` → second group.
2. Request `/API/x` (should be served by the second group) and `/x` (default
   group). Verify via origin logs of both groups.
3. Record the rule settings screenshots.

## Evidence (mandatory)
For each test: `evidences/agent-2/<TEST-ID>/` with request/response txt,
settings screenshots (control + full page with URL), **origin log excerpts**
(the decisive evidence), incident screenshots where expected, and
`<TEST-ID>_summary.md` (template in `evidences/README.md`).

## Reporting
- Fill the Batch 2 rows in `tests/TRACKER-agent2.md` (P/F/PP/NA + evidence +
  remarks). Never change Batch-1 rows.
- Finish with PR + summary: findings, config changes made and reverted, and the
  second server group details left for the coordinator.

## Safety
Lab only; inert payloads (SQLi probe only as a baseline check). Restore WAF
baseline and tell the operator what you left running.
