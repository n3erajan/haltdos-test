# AGENT 1 — BATCH 2 PROMPT (Load Balancing & Availability)

## Your mission
You completed Batch 1 (attack/evasion tests, 56 tests — merged to main). Now
you run the **Batch 2 Load Balancing & Availability** suite, which requires
**server/SSH access to the lab hosts** and an **additional origin instance**.
Your tests check Haltdos' application-delivery features (health monitors,
algorithms, failover, caching, compression, upstream handling, HA/config-sync,
availability), which cannot be verified from the client side alone.

## Environment
- WAF GUI: `https://10.254.252.31:9000/` — user `haltods` (try `haltdos`);
  WAF admin password: ASK the operator (not stored in repo).
- DVWA origin: `http://10.254.252.31/login.php` — `admin` / `password`.
- **SSH access to the lab host(s) is REQUIRED for this batch.** Ask the
  operator for host/user (and key/password) for:
  1. The WAF/DVWA host (10.254.252.31) — to control the origin service, add
     endpoints, read origin logs, and (if permitted) monitor WAF resources.
  2. A second origin instance — you will stand up a minimal HTTP echo/health
     server (e.g. `python3 -m http.server`, a tiny Flask app, or a second web
     app on a different port/container) so the WAF has ≥2 backend servers for
     load-balancing/failover tests. Confirm with the operator which approach is
     authorized (port/container details).
- Keep Operational Mode = **MITIGATION**; restore after each test. Prefix all
  WAF objects you create with `AGT1-`.

## Repository & git workflow (no-conflict rules)
- Branch: **`agent-1-batch2`** off latest `main` (pull first).
- You may ONLY edit: `tests/TRACKER-agent1.md` (your tracker — Batch 2 section)
  and `evidences/agent-1/` (your evidence). Never touch other agents' files,
  `TRACKER.md`, `agent.md`, `agent-prompts/`, or the test plan.
- Commit per test, push, open a PR to `main`. No force-push.

## Your Batch 2 scope (11 tests)
- **WAF-136** Health monitors (all types: HTTP/HTTPS/TCP/Custom Script; verify
  UP/DOWN transitions + HEALTH incidents by breaking `/health` on one origin).
- **WAF-137** Load balancing algorithms (Round Robin, Least Connections, IP
  Hash, Persistent Hash; 3 origins; verify distribution via origin IDs).
- **WAF-138** Failover and backup servers (stop primaries; verify backup serves;
  measure detection window).
- **WAF-139** Soft down (drain a server; live sessions complete, new sessions
  avoid it).
- **WAF-140** Session persistence (sticky cookie stays on same origin across
  requests; re-pin after origin failure).
- **WAF-141** Caching (cache `/static`; Minimum Use Before Caching; origin hit
  counts drop; POST/API not cached).
- **WAF-142** Compression (gzip/br on eligible MIME; `Vary`; small bodies
  excluded; origin response unchanged).
- **WAF-143** Upstream connection handling (timeouts/retries; slow origin →
  timeout incident; retry to healthy origin).
- **WAF-144** High availability & config sync — ONLY if a second WAF node is
  available; otherwise mark **NA** and record why.
- **WAF-193** Caching & compression benefit (compare origin RPS/bandwidth/
  latency with cache/compression on vs off; needs origin-side counters).
- **WAF-196** Availability: origin failure & recovery (stop origin under steady
  load; measure client-visible errors and recovery time).

Each test procedure is in `Haltdos_WAF_Feature_Assessment_Test_Plan.md`
(Section 9.10 / 12). Expected Results are fixed — never edit them.

## Evidence (mandatory)
For each test create `evidences/agent-1/<TEST-ID>/`:
- `<TEST-ID>_request_curl.txt` — commands + outputs (including load generator
  output: `hey`/`ab`/`wrk` text).
- `<TEST-ID>_settings.png` + `<TEST-ID>_settings_fullpage.png` — WAF
  configuration screens (monitor/algorithm/group/caching/compression settings),
  full page with URL visible.
- `<TEST-ID>_origin_log.txt` — origin-side access logs proving routing/hits
  (the key evidence for this batch).
- `<TEST-ID>_incident.png` — HEALTH/ERROR incidents where expected.
- `<TEST-ID>_summary.md` — template in `evidences/README.md`.

## Reporting
- Fill the Batch 2 rows in `tests/TRACKER-agent1.md` (status P/F/PP/NA +
  evidence + remarks). Never change Batch-1 rows.
- Verdicts: feature works → P; feature misbehaves → F; no second origin/node
  available → NA with reason; partial → PP.
- Finish with PR + summary: counts, findings, WAF/origin changes made and
  reverted, origin instance details left in place (so the next agent knows).

## Safety
Lab only. Bounded load (follow plan ceilings; stop conditions: error > 1%,
p95 > 2× baseline, CPU > 80%). Restore the WAF to baseline and leave the lab
environment clean (stop temporary echo servers only after your tests; tell the
operator what you left running).
