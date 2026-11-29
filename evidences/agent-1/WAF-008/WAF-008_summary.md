# WAF-008 — LibInjection validation on/off
- Date/time: 2026-11-27 13:20 (+0545)
- WAF profile mode used: MITIGATION
- Finding: The "Enable LibInjection" control is **not present** anywhere in this console:
  - Profile Settings page (`?module=app_info` for profile `s9zt734dwibmfmfc`) shows only: Operational Mode, Paranoia Level, Enable Signature Validations, Enable Response inspection, Application Type/Framework/Language/Server/Database/OS, User Groups, Temporary Blacklist Duration
  - Profile config API (`/v1/stack/VAEN4OOVDW/adc?referenceId=...GENERAL`) returns JSON without any libinjection key (`{"mode":"MITIGATION","paranoia":"LOW","enableSignature":true,"enableResponseInspect":true,...}`)
  - Loaded JS bundles contain no "libinjection" string
  - System/license page shows **HD-CAN-WAF (Community edition)**, 200 Mbps, expiry 20-12-2026
- Docs list "Enable LibInjection" (default False) under Professional edition Security page.
- Expected vs actual: Not executable — the control/API field does not exist in the deployed Community edition console; cannot perform the on/off comparison.
- Status: NA

 (Not Applicable on this edition/build)
- Notes: Flag for the final report as an edition-limited feature. Signature-based SQLi/XSS detection was verified independently (WAF-004/005/006/007).
