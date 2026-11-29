# WAF-119 / 120 — TLS protocol versions and cipher suite profiles

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA) — SSL Management

## What was done
- **Profiles (120)**: SSL Cipher Suites selector offers MODERN / INTERMEDIATE (default) / OLD / CUSTOM.
  Upstream SSL protocols + upstream cipher lists also configurable.
- **Protocol versions (119)**: probes via curl `--tlsv1.x/--tls-max` against `https://10.254.252.31`:
  - INTERMEDIATE: TLS1.0=200, TLS1.1=200, TLS1.2=200, TLS1.3=200 (all accepted)
  - MODERN (temporarily set, then restored): TLS1.0=000 (handshake blocked), TLS1.1=200, TLS1.2=200, TLS1.3=200
  → the TLS-version restriction control is functional (MODERN rejects TLS1.0; minimum effective ~1.1).

## Evidence
- WAF-119_tls_protocol_probe.txt — status matrix for both profiles
- WAF-120_ssl_page_modern.png — SSL page with cipher profile selector (MODERN state)
- API payloads: referenceId LISTENER:ohgfgfwv122xpdqi:SSL (cipherSuite field changed + restored)

## Expected vs actual
- Expected: listener TLS version floor adjustable by profile; weak protocols can be disabled.
- Actual: yes — verified (P). Note: with the default INTERMEDIATE profile TLS1.0/1.1 remain enabled
  (hardening suggestion).

## Status: P
## Notes
- Old ciphers (RC4/3DES) could not be probed: client OpenSSL 3.4 no longer implements them.
