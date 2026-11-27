# WAF-114 / 116 — Internal antivirus (EICAR) and secure upload end-to-end

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA), DEFAULT profile — Antivirus module

## WAF-114 (internal AV: EICAR)
- Antivirus mode options: DISABLE (default) / INTERNAL / EXTERNAL (ICAP fields: server, port 1344,
  REQMOD, timeout 800ms, header name/value). Set to INTERNAL, saved, confirmed in config.
- Tests via DVWA upload module (logged in as admin, CSRF token flow):
  1. `eicar.txt` upload → **403 WAF block page**, but the blocking rule was the restricted-extension
     signature **999001028** (FILE UPLOAD DROPS, content "txt"), not an AV scan.
  2. `eicar.zip` (contains EICAR string) → **uploaded successfully (200)** — internal AV did not
     flag the EICAR payload in the zip.
- Interpretation: with INTERNAL AV configured, no AV-based drop observed for an allowed-extension
  EICAR carrier; EICAR .txt was dropped by the extension policy instead. Possible causes: AV engine
  not active/unlicensed in this edition, or archives not scanned. → PP / F-grade for AV-specific
  detection (flag).

## WAF-116 (secure upload end-to-end)
- Upload pipeline runs through the WAF (policy+signature checks on multipart bodies: restricted
  extensions/files, allowed MIME list). WAF 403 block page returned for restricted extensions with
  reference IDs (evidence). End-to-end upload of allowed files works (DVWA success message).
- Status: P for the WAF-side upload controls; full "secure upload workflow (KB 1008)" not fully
  assessed.

## Evidence
- WAF-114_upload_response.txt (eicar.txt block page), WAF-114_eicar_zip_response.txt (zip success),
  WAF-114_benign_upload_response.txt (benign txt block page), WAF-114_login_ay.txt
- Antivirus page: profile module page (mode INTERNAL)
- Incident dump for rule 999001028 (restricted extension) captured from console

## Status: 114 PP (AV detection not demonstrated; policy drop demonstrated) · 116 P (controls verified)
## Notes
- AV mode restored to DISABLE after testing.
