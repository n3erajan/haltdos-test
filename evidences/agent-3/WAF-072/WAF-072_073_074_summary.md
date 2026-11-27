# WAF-072 / 073 / 074 — Tor, Anonymous proxy, Bad reputation traffic

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA), DEFAULT profile — Bot Protection module

## What was done
- The Bot Protection page exposes per-class actions for:
  - **Tor Traffic** (torTraffic): NO ACTION / SEND CAPTCHA / SEND CRYPTO CHALLENGE / DROP
  - **Anonymous Proxy Traffic** (proxyTraffic): same action set
  - **Bad Reputation Traffic** (badReputationTraffic): same action set
- Configured all three = DROP via console API (accepted + persisted), then restored to NO ACTION.
- Threat-intel available: system Intel version 2026.11.26.19 (built-in threat stream feed) —
  no custom intel feeds configured (System > Integrations > Threat Intel).

## Evidence
- WAF-070_bot_protection_page_before.png — the three action dropdowns visible
- WAF-074_threat_intel_page.png (System > Integrations > Threat Intel, empty custom feeds)
- env/system_updates_version.png — Intel version 2026.11.26.19

## Expected vs actual
- Expected: traffic from Tor/proxy/bad-reputation sources is acted upon per config.
- Actual: configuration surface exists and saves (P for feature presence). Live enforcement could NOT be
  verified from this lab: no Tor exit/proxy/bad-reputation source IP is reachable from the test client
  (no torsocks, no VPN, no compromised/known-bad source).

## Status: PP for each (config verified; enforcement requires external traffic sources)
## Notes
- Re-run from a Tor exit/proxy/bad-rep source (or point Threat Intel at a test feed containing the
  client's IP, see WAF-092) to complete runtime verification.
