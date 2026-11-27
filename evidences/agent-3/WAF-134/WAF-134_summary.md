# WAF-134 — Application-specific policies (Website vs Web Service vs WebSocket)

- Date/time: 2026-11-27
- WAF profile mode used: DEFAULT = MITIGATION
- Listener: aayushdvwaTest (DVWA) — Security Profiles

## What was done
- Verified the Application Type selector on the security profile settings and add-profile forms.
  Options exposed: **WEBSITE**, **WEB SERVICE**, **WEB SOCKET**.
- Created `AGT3-website-profile` with type **WEBSITE** (applied to URI /agt3site*) while the
  DEFAULT profile on the same listener remains **WEB SERVICE** — both types coexist and are
  independently assignable to matching traffic on the same listener.
- Verified the profile settings page (DEFAULT) carries per-application context fields:
  Application Framework (Drupal/WordPress/Joomla/Laravel/...), Language, Server, Database, OS.

## Evidence
- WAF-134_profile_settings_app_type.png — DEFAULT profile settings: Application Type dropdown (WEB SERVICE selected), app context fields
- WAF-133_add_profile_form_filled.png — add-profile form showing Application Type = WEBSITE
- WAF-133_profiles_list_final.png — both profile types listed on the same listener

## Expected vs actual
- Expected: distinct policy templates per application type (Website/Web Service/WebSocket).
- Actual: P — the three types are first-class profile types; a WEBSITE and a WEB SERVICE profile
  were simultaneously active on one listener. No WebSocket endpoint on origin to exercise the
  WEB SOCKET type live (note).

## Status: P
## Notes
- WebSocket type not traffic-tested (Batch 2 needs a WS endpoint — WAF-105).
