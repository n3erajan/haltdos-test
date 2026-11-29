# WAF-082 — Mobile app protection (Anti-BOT Mobile SDK)

- Date/time: 2026-11-29

## What was done
1. Searched the console for Anti-BOT Mobile SDK / licensing surface:
   - System > Settings > Updates contains "Update License" / "Upgrade License" buttons (screenshot).
   - No Anti-BOT SDK module/flag appears anywhere in the UI (tabs/pages scanned: integrations,
     bot protection, fingerprint setup, updates).
2. The plan requires the SDK license/integration; no evidence of SDK licensing in this build/edition.

## Evidence
- WAF-082_license_update_page.png — license/update page (no SDK entry)

## Status: NA (SDK/license not present in this deployment)
## Notes
- If the Anti-BOT Mobile SDK is an add-on, it is not licensed/ref in this environment.
