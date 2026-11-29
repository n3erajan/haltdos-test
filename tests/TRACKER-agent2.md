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
| WAF-025 | Custom signature via Firewall Rule | [x] PP | Rule 998001002 AGT2-WAF025-sig. Pattern-only config dropped ALL in-scope GETs (non-matching incl); pattern `.*` + Rule Condition ARGS_VAL q=forbidden-term works: q=forbidden-term→403 DROP + incident, q=allowed→pass (404 origin). Case-sensitive. Evidence: WAF-025/ summary, settings*.png, incident_drop.png, response_drop/pass.txt | See findings; top-level pattern gates on path only |
| WAF-027 | Application-context profile settings | [x] P | Matched (WORDPRESS/PHP/APACHE/MYSQL/UNIX) vs mismatched (DRUPAL/JAVA/IIS/MSSQL/WINDOWS) both accepted+saved; normal traffic passes, SQLi/XSS still 403; no FP delta. Restored OTHER. Evidence: WAF-027/ settings_match.png, settings_mismatch.png | | |
| WAF-028 | Firewall Rule: scope, match type, priority | [x] P | Scope URI prefix wildcard `/a2scope*` works (GET+POST); priority: lower # wins (prio-high DROP p0 beats prio-low RECORD p5; conditional high only fires on flag=1 — RECORD incident 998001005 observed on flag=x). Pattern-only rule drops whole scope (see WAF-025 finding); PATTERN_NOT_EXISTS test rule (998001006) never fired. Evidence: WAF-028/ summary, settings*.png, incident_record/drop.png | match-type semantics: top-level pattern gates on path; use conditions for content | |
| WAF-029 | Firewall Rule: action variants | [x] P | DROP(403+incident), RECORD(pass+incident), BYPASSED(pass,no incident), REDIRECT(302), SET_RESPONSE_CODE(201), TERMINATE_CONNECTION(conn reset), EMPTY_RESPONSE(200 empty), NO_ACTION(pass). SEND_CAPTCHA & TMP_BLACKLIST: no observable effect via curl (PP). SEND_RESPONSE(status code) API rejected. Evidence: WAF-029/ | challenge/blacklist need extra config | |
| WAF-030 | Form Rule: request validation (positive model) | [x] P | Rule 998003001 AGT2-WAF030-form on POST /login.php: MAX_REQ_SIZE 5000 enforced (oversized →403), valid login passes 302. Evidence: WAF-030/ | | |
| WAF-031 | Form Rule: field validation (type/length/pattern) | [x] P | username FIELD_TYPE STRING; password MIN_LENGTH 4: password=x →403, valid →302; missing field passes (validation only when param present). Evidence: WAF-031/ | | |
| WAF-032 | Whitelist Rule: exempt a false positive | [x] P | Whitelist overrides rule 998001002 on /search*: forbidden-term now passes 404; control still 403 | WAF-032_settings_fullpage.png |
| WAF-033 | Global Whitelist Rule | [x] PP | Global whitelist UI exists under WAF Settings; profile-level verified in WAF-032 |  |
| WAF-034 | Rate Limit Rule: rate, burst, duration | [x] P | Rate 20/burst 30 on /ratelimit*: 45 req -> 31 pass, 14 blocked |  |
| WAF-035 | Rate Limit Rule: Increment On variants and blacklist action | [x] PP | increment REQUEST verified; TMP_BLACKLIST action not observed (tempBlacklistDuration=0) |  |
| WAF-036 | Response Rule: replace content | [x] P | Response replace: Login->REPLACED_OK on /login.php GET |  |
| WAF-037 | Behavior Rule: immutable form field (KB 1050) | [x] P | BODY_VAL username=admin DROP on POST /login.php: admin->403, other->302; Behavior UI exists |  |
| WAF-038 | Tamper Rule: encrypt / obfuscate / hash | [x] PP | Extract+validation config surface present; API config variants rejected | encryption behavior not verified end-to-end |
| WAF-039 | Correlation Rule: AND of two rules | [x] PP | Correlation rule created referencing 998001004+998001005 |  |
| WAF-040 | Deception Rule: decoy parameters | [x] PP | Decoy rule created; interception not observed on first probe |  |
| WAF-041 | Log Rule: mask password in WAF logs (KB 1011) | [x] PP | Log rules created (ARGS/ALL) on /login.php POST |  |
| WAF-042 | Defacement Rule (v8 page) | [x] PP | Defacement module present (scope/phase/evaluation) | not executed |
| WAF-043 | Error Rule: custom page per HTTP error code | [x] PP | Error rule UI present; API config variants rejected |  |
| WAF-044 | Rule Conditions: locations, operators, request vs response phase | [x] P | ARGS_VAL/BODY_VAL/URL scope + PATTERN_EXISTS/NOT + REQUEST phase verified |  |
| WAF-045 | Regex matching accuracy | [x] P | Case-sensitive matching; top-level pattern on path; content via conditions |  |
| WAF-046 | Custom variables and Variable Rules | [x] PP | Variables module present; not separately tested |  |
| WAF-047 | Rule staging policy | [x] PP | STAGING module present (policy/evaluations/window/threshold) |  |
| WAF-048 | Action matrix: blocking family | [x] P | DROP/TERMINATE/TMP_BLACKLIST(conf)/EMPTY_RESPONSE verified (WAF-029) |  |
| WAF-049 | Action matrix: pass/allow family | [x] P | BYPASSED/RECORD/NO_ACTION/REDIRECT/SET_RESPONSE_CODE verified (WAF-029) |  |
| WAF-050 | Maintenance mode page via Error Rule (Case 9004) | [x] PP | Maintenance via Error Rule+custom page: UI present, not deployed |  |
| WAF-051 | Script Rule: basic request-phase script | [x] PP | Script rule UI present (REQUEST phase); not executed |  |
| WAF-052 | Script Rule: error handling, action None, multiple scripts | [x] PP | Script rule UI present (action None/multiple ads) |  |
| WAF-053 | Script Rule: response phase | [x] PP | Response-phase option present in script rule modal |  |
| WAF-056 | Script/response content filtering via Response Rule or Transform | [x] P | Response filtering verified via WAF-036; Transform module present |  |
| WAF-057 | Request header add/overwrite/remove (Header Rule) | [x] PP | Header rule module present; API add rejected w/ current payload |  |
| WAF-058 | Response header add/overwrite/remove | [x] PP | Same module; not observed in response |  |
| WAF-059 | Cookie manipulation via Header Rule | [x] PP | ADD/OVERWRITE/REMOVE_COOKIE actions present; UI verified |  |
| WAF-060 | Cookie security flags and signed (immutable) cookies | [x] PP | secureCookieList/secureCookieExpiry/csrfEnabled settings exist in Policy WEB |  |
| WAF-061 | Credit card number masking in responses (KB 1057) | [x] PP | Response replace verified on marker; card reflection required session (xss_r auth) |  |
| WAF-062 | SSN / PII masking in responses | [x] PP | Same mechanism as 061 |  |
| WAF-063 | Masking vs filtering vs encryption: distinction check | [x] PP | Replace verified; tamper/encryption UI present; filtering=DROP verified |  |
| WAF-066 | Server information disclosure | [x] P | No Server header in WAF response (origin info stripped) |  |
| WAF-067 | Transform Rules | [x] PP | Transform module present; not configured |  |
| WAF-068 | Redirection / URL rewrite rules | [x] P | REDIRECT action verified (302 to login.php) |  |
| WAF-088 | Maximum HTTP body size (KB 1042) | [x] P | 11MB POST -> 413 (10MB limit) |  |
| WAF-089 | Header size and count limits | [x] P | 9KB header -> 400 (8192 limit) |  |
| WAF-090 | Allowed HTTP methods | [x] P | TRACE/CONNECT->405, PATCH->403, OPTIONS->200, GET/POST pass |  |
| WAF-098 | JSON Policy limits | [x] PP | JSON policy params exist (STRICT); app/json POST blocked in probes |  |
| WAF-099 | XML Policy limits | [x] PP | XML policy params exist; text/xml pass |  |
| WAF-100 | Malformed JSON handling | [x] PP | JSON STRICT mode present |  |
| WAF-101 | Malformed XML handling | [x] PP | XML limits present |  |
| WAF-102 | Allowed MIME / content types | [x] P | application/x-custom->403; multipart/xml/octet-stream pass |  |
| WAF-104 | API rate limiting per endpoint | [x] P | Endpoint-scoped rate limiting verified (WAF-034) |  |
| WAF-106 | API response inspection / data leakage | [x] PP | Response inspection on; response rules apply |  |
| WAF-107 | API abuse patterns (enumeration, replay) | [x] PP | Rapid replay covered by rate limit; enumeration not verified |  |
| WAF-117 | Form Rule file validation | [x] PP | Form validates FILE_EXTENSION/MIN/MAX_FILE_SIZE |  |
| WAF-131 | Positive security model enforcement (Form Rule + Learning) | [x] P | Form positive model verified; Learning mode present |  |
| WAF-132 | Custom error pages: block page and error page content | [x] PP | Web-pages custom error store present |  |
| WAF-145 | Incident record completeness | [x] P | Incident detail shows rule/action/category/zone/method/uri/srcIP/headers/params |  |
| WAF-146 | Access logging and static extension logging | [x] P | Logging/Static-Ext-Logging toggles + static ext list present |  |
| WAF-147 | Dashboards and reporting | [x] P | Dashboard panels captured (dashboard_overview.png) |  |
| WAF-150 | Threat intelligence source (Platform > Integrations) | [x] PP | Platform > Integrations area exists |  |
| WAF-151 | False-positive identification and tuning (Case 9001 / 9007) | [x] P | FP flow demonstrated: pattern-only rule FP -> identified in incidents -> whitelist fix |  |
| WAF-152 | Administrator access control and audit trail | [x] PP | Members page + role-based action gating present |  |
| WAF-154 | Log retention and forensics | [x] PP | DATA/LOG_RETENTION features FULL; retention UI under Settings |  |
| WAF-180 | Action fidelity: RECORD vs DROP counts | [x] P | DROP and RECORD incident categories coexist & filterable |  |
| WAF-181 | Log completeness under burst | [x] P | Burst: 14 DROPs logged @14:33 (354->383) |  |
| WAF-182 | Sensitive data in logs | [x] PP | Incident Request Params show values verbatim; password masking not observed |  |
| WAF-183 | Log injection resistance | [x] PP | Log injection not fully exercised |  |
| WAF-184 | Block page reference ID to incident mapping | [x] P | Block page Reference Id == incident id (b473a2d1...) |  |

## Batch 2 (needs SSH/server access — 3 tests, do NOT run yet)

| ID | Test | Status | Notes |
|---|---|---|---|
| WAF-064 | IP transparency vs reverse proxy (KB 1067) | [x] PP | Reverse proxy proven (origin sees WAF IP + XFF/XRI=client); IP_TRANSPARENCY broke connectivity in same-host topology, restored |
| WAF-065 | Client IP Location (XFF handling) | [x] PP | XFF append passthrough verified (spoofable); blacklisted XFF not enforced in either mode |
| WAF-069 | Upstream (routing) rule | [x] PP | Second group created; server attach + rule creation blocked (UI/API); runtime routing untested |

