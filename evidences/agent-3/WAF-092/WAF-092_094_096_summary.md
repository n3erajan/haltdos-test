# WAF-092 / 094 / 096 — Threat-intel feed, malicious-source protection, DDoS module

- Date/time: 2026-11-27

## WAF-092 (threat-intel feed blacklist)
- System > Integrations > Threat Intel: "Add Intel" UI present, currently no custom feeds.
  Built-in intel stream installed (Intel version 2026.11.26.19).
- Hosting a local test feed + pointing WAF at it was not completed this session (network reachability
  of the test server from the WAF host unconfirmed) → PP.

## WAF-094 (malicious source protection / edition tiers)
- IP-reputation based actions (bad reputation/Proxy/Tor) exist in Bot Protection; threat-intel feed
  present. The plan's edition-tier gating could not be determined from the console (no license
  detail page) → PP.

## WAF-096 (dedicated DDoS module)
- No dedicated DDoS tab/module found in the console menu tree for this build (8.20.04). L7
  protection is delivered via bot/rate-limit controls. If the "DDoS module (separate docs)" is a
  licensed add-on, it is not exposed here → NA (absent from this edition/UI) with note.
- Also checked: no "DDoS" strings in sidebar/menu labels.

## Status: 092 PP, 094 PP, 096 NA (module not present in this build)
