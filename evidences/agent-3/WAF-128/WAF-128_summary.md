# WAF-128 — HTTP/2

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA)

## What was done
- Operational Settings include "Enable HTTP 2.0" checkbox (default OFF).
- ALPN probe (openssl s_client -alpn h2,http/1.1): server advertises only **http/1.1**.
- Set enableHttp2=true via API (accepted), re-probed: ALPN still http/1.1 — no h2 offered within
  the observation window (may require listener reload/restart to take effect). Restored to OFF.

## Evidence
- WAF-128_alpn_probe.txt — ALPN results pre/post enable

## Expected vs actual
- Expected: enabling HTTP/2 makes the listener negotiate h2.
- Actual: control exists and accepts configuration; ALPN not observed after enable (PP).
  Current delivered behavior: HTTP/1.1 only.

## Status: PP
## Notes
- Recommend applying via GUI save + listener restart, then re-probe with `--http2`.
