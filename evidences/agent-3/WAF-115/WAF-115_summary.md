# WAF-115 — External AV via ICAP

- Date/time: 2026-11-29
- Listener: AGT3-api (api.agt3.lab), profile Antivirus module.

## What was done
- Antivirus module exposes mode EXTERNAL with ICAP fields: server IP, port (default 1344),
  service name, method REQMOD, timeout 800ms, header name/value regex — all present in the UI.
- No c-icap/ClamAV (or other ICAP appliance) was available on the lab network, and standing one
  up was out of scope for this session. Therefore EXTERNAL mode was not configured/tested.

## Evidence
- Antivirus settings page screenshots (Batch 1 evidence show mode DISABLE/INTERNAL/EXTERNAL options;
  ICAP fields visible when EXTERNAL selected)

## Status: NA (ICAP server not available in lab)
## Notes
- Internal AV was tested in Batch 1 (WAF-114): EICAR .txt blocked by extension rule 999001028;
  EICAR-in-zip passed (AV-specific detection not demonstrated).
