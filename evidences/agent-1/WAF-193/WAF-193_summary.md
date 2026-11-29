# WAF-193 — Caching & compression benefit

- Date/time: 2026-11-29 · Listener AGT1-lb

## What was done
- Compression benefit measured: /big uncompressed payload ≈300KB; with gzip through WAF the response
  body was **2439 bytes** (download size), i.e. ~99% bandwidth reduction; Vary: Accept-Encoding
  present. Small bodies (<1KB) untouched.
- Caching benefit: no cache serving under default empty filter set (see WAF-141) → bandwidth/latency
  benefit of caching could not be quantified; origin hit counts unchanged (8/8).

## Status: PP (compression benefit quantified; caching benefit pending filter configuration)
