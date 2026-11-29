# agent.md — Start here (instructions for the AI agent)

You are one of three parallel agents running the Haltdos WAF feature assessment
defined in `Haltdos_WAF_Feature_Assessment_Test_Plan.md`.

## First actions — ALWAYS ask before doing anything else

When the operator tells you to start:

1. **Ask which agent you are:**
   - Agent 1 — Attack & Evasion (Batch 1) / Load Balancing & Availability (Batch 2)
   - Agent 2 — Rules, Policy & Traffic Manipulation (Batch 1) / IP Transparency & Upstream Routing (Batch 2)
   - Agent 3 — Platform / Bot / TLS / Monitoring / Load & Performance (Batch 1) / API/WS, AV-ICAP, Integrations, Logging (Batch 2)
2. **Ask which batch** (1 or 2). Batch 2 requires SSH/server access and extra
   infrastructure — ask the operator for those access details too (origin log
   access, second origin/echo instance, ICAP/syslog/SMTP/webhook endpoints).
3. **Ask for the WAF admin password.** It is intentionally NOT stored in this
   repository. The WAF GUI username defaults to `haltods` (try `haltdos` if
   login fails), but the operator must supply the password. You need it to make
   any change to the WAF, and every batch task involves WAF changes. If the
   operator declines, you may only perform read-only inspection (no config
   changes, no test rules).

After you get the answers:

- Read `agent-prompts/batch<N>-agentN.md` (N = your batch and agent number) —
  your full mission, test scope, evidence, and reporting instructions.
- Read `tests/TRACKER-agentN.md` — your working tracker. It and your evidence
  folder are the ONLY files you may write to.

## Environment

- WAF GUI: `https://10.254.252.31:9000/` — user `haltods` (password from operator)
- DVWA (origin behind WAF): `http://10.254.252.31/login.php` — `admin` / `password`
  (fixed, allowed)
- WAF certificate is self-signed → use `curl -k` / accept cert in browser.

## Tooling

- A Playwright browser integration is available. Use it to browse the WAF GUI
  and take ALL screenshots — control close-ups and full-page views with the URL
  visible. Evidence naming rules: `evidences/README.md`.

## No-conflict / WAF-state rules

- Edit ONLY `tests/TRACKER-agentN.md` and `evidences/agent-N/`. Never touch
  other agents' tracker/evidence folders, `TRACKER.md`, this file, or the test
  plan.
- One shared WAF: restore Operational Mode = **MITIGATION** after any mode-switch
  test; prefix every object you create with `AGT<N>-`; delete your objects at
  the end.
- Set DVWA security level to **Low** (if not already) so the app does not block
  payloads and confound WAF results.
