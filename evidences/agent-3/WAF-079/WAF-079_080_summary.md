# WAF-079 / 080 — Automated scraping protection (KB 1035) and brute-force protection (KB 1013)

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA)

## What was done
- Searched the console UI for dedicated scraping / brute-force controls: none found as standalone
  modules in this build (8.20.04).
- Mechanisms that map to these controls in this build:
  - Scraping: **Suspicious Crawlers** rate limiting (WAF-070) + **Bot Request Rate/Burst** (WAF-071)
  - Brute-force: **Learning Error/Drop Rate** anomaly auto-blacklist (WAF-095) + **Temporary Blacklist
    Duration** on the profile (GENERAL.tempBlacklistDuration) + **Failed Challenge Action = Temporary
    Blacklist** (WAF-078)

## Evidence
- WAF-070_bot_protection_page_before.png (suspicious crawlers / rate controls)
- WAF-095 evidence (error/drop rate learning controls)
- env/profile_default_settings_before.png (Temporary Blacklist Duration field)

## Expected vs actual
- Expected: dedicated automated-scraping and login brute-force protection features.
- Actual: no dedicated UI; related mechanisms exist via bot rate limiting + anomaly/temp-blacklist.
  Runtime enforcement not triggered in lab (see WAF-070/071/095). → PP.

## Status: PP
## Notes
- Verify against Haltdos KB 1035 / 1013 for exact feature mapping in this edition.
