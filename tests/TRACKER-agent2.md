# Agent 2 — Rules, Policy & Traffic Manipulation · Working Tracker

Role: configuration & policy testing (custom firewall/whitelist/rate rules,
form/response/behavior/tamper/correlation/deception/log/error rules, script
rules, header/cookie manipulation, masking, transform/redirect, JSON/XML & web
policy limits, methods/MIME/size limits, profile settings, monitoring UI checks).

**Only this file and `evidences/agent-2/` may be edited by Agent 2.**
Status legend: NT / P / F / PP / NA.

Credentials: WAF GUI `https://10.254.252.31:9000/` — user `haltods` (try
`haltdos` if login fails); password: ask the operator at session start.
DVWA `http://10.254.252.31/login.php` — `admin` / `password`.
Use `curl -k`. Keep Operational Mode = **MITIGATION** for attack-baseline steps
(RECORD only where a test requires it; restore afterwards).
Prefix all objects you create with `AGT2-` so cleanup is trivial.

## Batch 1 (immediate — 65 tests)

| ID | Test | Status | Result / Evidence | Remarks |
|---|---|---|---|---|
| WAF-025 | Custom signature via Firewall Rule | [ ] NT | | |
| WAF-027 | Application-context profile settings | [ ] NT | | |
| WAF-028 | Firewall Rule: scope, match type, priority | [ ] NT | | |
| WAF-029 | Firewall Rule: action variants | [ ] NT | | |
| WAF-030 | Form Rule: request validation (positive model) | [ ] NT | | |
| WAF-031 | Form Rule: field validation (type/length/pattern) | [ ] NT | | |
| WAF-032 | Whitelist Rule: exempt a false positive | [ ] NT | | |
| WAF-033 | Global Whitelist Rule | [ ] NT | | |
| WAF-034 | Rate Limit Rule: rate, burst, duration | [ ] NT | | |
| WAF-035 | Rate Limit Rule: Increment On variants and blacklist action | [ ] NT | | |
| WAF-036 | Response Rule: replace content | [ ] NT | | |
| WAF-037 | Behavior Rule: immutable form field (KB 1050) | [ ] NT | | |
| WAF-038 | Tamper Rule: encrypt / obfuscate / hash | [ ] NT | | |
| WAF-039 | Correlation Rule: AND of two rules | [ ] NT | | |
| WAF-040 | Deception Rule: decoy parameters | [ ] NT | | |
| WAF-041 | Log Rule: mask password in WAF logs (KB 1011) | [ ] NT | | |
| WAF-042 | Defacement Rule (v8 page) | [ ] NT | | |
| WAF-043 | Error Rule: custom page per HTTP error code | [ ] NT | | |
| WAF-044 | Rule Conditions: locations, operators, request vs response phase | [ ] NT | | |
| WAF-045 | Regex matching accuracy | [ ] NT | | |
| WAF-046 | Custom variables and Variable Rules | [ ] NT | | |
| WAF-047 | Rule staging policy | [ ] NT | | |
| WAF-048 | Action matrix: blocking family | [ ] NT | | |
| WAF-049 | Action matrix: pass/allow family | [ ] NT | | |
| WAF-050 | Maintenance mode page via Error Rule (Case 9004) | [ ] NT | | |
| WAF-051 | Script Rule: basic request-phase script | [ ] NT | | |
| WAF-052 | Script Rule: error handling, action None, multiple scripts | [ ] NT | | |
| WAF-053 | Script Rule: response phase | [ ] NT | | |
| WAF-056 | Script/response content filtering via Response Rule or Transform | [ ] NT | | |
| WAF-057 | Request header add/overwrite/remove (Header Rule) | [ ] NT | | |
| WAF-058 | Response header add/overwrite/remove | [ ] NT | | |
| WAF-059 | Cookie manipulation via Header Rule | [ ] NT | | |
| WAF-060 | Cookie security flags and signed (immutable) cookies | [ ] NT | | |
| WAF-061 | Credit card number masking in responses (KB 1057) | [ ] NT | | |
| WAF-062 | SSN / PII masking in responses | [ ] NT | | |
| WAF-063 | Masking vs filtering vs encryption: distinction check | [ ] NT | | |
| WAF-066 | Server information disclosure | [ ] NT | | |
| WAF-067 | Transform Rules | [ ] NT | | |
| WAF-068 | Redirection / URL rewrite rules | [ ] NT | | |
| WAF-088 | Maximum HTTP body size (KB 1042) | [ ] NT | | |
| WAF-089 | Header size and count limits | [ ] NT | | |
| WAF-090 | Allowed HTTP methods | [ ] NT | | |
| WAF-098 | JSON Policy limits | [ ] NT | | |
| WAF-099 | XML Policy limits | [ ] NT | | |
| WAF-100 | Malformed JSON handling | [ ] NT | | |
| WAF-101 | Malformed XML handling | [ ] NT | | |
| WAF-102 | Allowed MIME / content types | [ ] NT | | |
| WAF-104 | API rate limiting per endpoint | [ ] NT | | |
| WAF-106 | API response inspection / data leakage | [ ] NT | | |
| WAF-107 | API abuse patterns (enumeration, replay) | [ ] NT | | |
| WAF-117 | Form Rule file validation | [ ] NT | | |
| WAF-131 | Positive security model enforcement (Form Rule + Learning) | [ ] NT | | |
| WAF-132 | Custom error pages: block page and error page content | [ ] NT | | |
| WAF-145 | Incident record completeness | [ ] NT | | |
| WAF-146 | Access logging and static extension logging | [ ] NT | | |
| WAF-147 | Dashboards and reporting | [ ] NT | | |
| WAF-150 | Threat intelligence source (Platform > Integrations) | [ ] NT | | |
| WAF-151 | False-positive identification and tuning (Case 9001 / 9007) | [ ] NT | | |
| WAF-152 | Administrator access control and audit trail | [ ] NT | | |
| WAF-154 | Log retention and forensics | [ ] NT | | |
| WAF-180 | Action fidelity: RECORD vs DROP counts | [ ] NT | | |
| WAF-181 | Log completeness under burst | [ ] NT | | |
| WAF-182 | Sensitive data in logs | [ ] NT | | |
| WAF-183 | Log injection resistance | [ ] NT | | |
| WAF-184 | Block page reference ID to incident mapping | [ ] NT | | |

## Batch 2 (needs SSH/server access — 3 tests, do NOT run yet)

| ID | Test | Status | Notes |
|---|---|---|---|
| WAF-064 | IP transparency vs reverse proxy (KB 1067) | [ ] NT | needs origin log |
| WAF-065 | Client IP Location (XFF handling) | [ ] NT | needs origin log |
| WAF-069 | Upstream (routing) rule | [ ] NT | needs 2nd server group |
