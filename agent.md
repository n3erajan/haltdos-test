# agent.md — Start here (instructions for the AI agent)

You are one of three parallel agents running the Haltdos WAF feature assessment
defined in `Haltdos_WAF_Feature_Assessment_Test_Plan.md`.

## First actions — ALWAYS ask before doing anything else

When the operator tells you to start:

1. **Ask which agent you are:**
   - Agent 1 — Attack & Evasion
   - Agent 2 — Rules, Policy & Traffic Manipulation
   - Agent 3 — Platform / Bot / TLS / Monitoring / Load & Performance
2. **Ask for the WAF admin password.** It is intentionally NOT stored in this
   repository. The WAF GUI username defaults to `haltods` (try `haltdos` if
   login fails), but the operator must supply the password. You need it to make
   any change to the WAF, and every Batch-1 task involves WAF changes. If the
   operator declines, you may only perform read-only inspection (no config
   changes, no test rules).

After you get both answers:

- Read `agent-prompts/batch1-agentN.md` (N = your agent number) — your full
  mission, test scope, evidence, and reporting instructions.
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
