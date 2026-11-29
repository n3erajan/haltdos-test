# WAF-142 — Compression

- Date/time: 2026-11-29 · Listener AGT1-lb

## What was done
- PERFORMANCE COMPRESSION enabled by default: minLengthForCompression=1000, responseTypeFilter incl.
  'any', broad MIME list, minHttpVersion 1.1.
- Probes (through WAF):
  - `GET /big` (~300KB text/plain) with `Accept-Encoding: gzip` → 200, **Content-Encoding: gzip**,
    **Vary: Accept-Encoding**, download 2439 bytes (≈99% reduction).
  - `GET /static/small.txt` (34 B) with gzip → 200, no Content-Encoding (below min length).

## Evidence
- WAF-142_compression_settings.png
- WAF-142_big_gzip.txt / WAF-142_small_gzip.txt (headers)

## Status: P
