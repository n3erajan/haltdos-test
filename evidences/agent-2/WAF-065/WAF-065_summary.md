# WAF-065 — Client IP Location (XFF handling)

- Date/time: 2026-11-29 · Listener AGT2-proxy

## What was done
1. **clientIpLocation = SRC_IP (default)**: request with forged `X-Forwarded-For: 203.0.113.9`.
   Origin log shows `XFF=203.0.113.9, 10.254.252.151` and `XRI=10.254.252.151` — WAF **appends**
   the real client to the caller-supplied XFF (does not strip untrusted values).
2. **clientIpLocation = X_FORWARDED_FOR**: same probe → origin log unchanged pattern
   (`XFF=203.0.113.9, 10.254.252.151`); request still 200.
3. **Enforcement check**: added `203.0.113.9/32` to the profile GEO_IP blacklist (saved via GUI)
   and re-requested with that XFF → **200 (not blocked)** in both location modes. Blacklisted XFF
   value was not enforced on traffic (consistent with the IP-controls non-enforcement finding F-01).
4. Restored clientIpLocation=SRC_IP and cleared the geo blacklist.

## Evidence
- origin-MAIN.log excerpts (xff1/xff2: appended chain; xff3 with blacklist still 200)
- WAF-064_operational_settings.png (client IP location control visible)

## Expected vs actual
- Expected: SRC_IP uses socket source; XFF mode uses header; spoofed XFF trust/blacklist behavior defined.
- Actual: header passthrough verified (append behavior); XFF-mode blacklist enforcement not observed
  (PP/F for enforcement). Spoofable XFF is forwarded to origin (exposure noted).

## Status: PP
## Notes
- For deployments trusting XFF, an unauthenticated client can influence the forwarded chain
  (203.0.113.9 first in list) — recommend stripping/spoof protection.
