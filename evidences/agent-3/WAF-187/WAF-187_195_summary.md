# WAF-187..195 — Performance / load suite (client-side subset)

- Date/time: 2026-11-27
- All tests small & bounded per plan (≤500 requests total in this batch).

## WAF-187 (baseline latency/throughput: direct vs BYPASS)
- HTTP GET /login.php x60 through WAF (MITIGATION): avg **16 ms**, min 6.3 ms, max 34 ms,
  p95 31.8 ms.
- No direct-to-origin path available from this client to compute full comparison → PP.

## WAF-188 (inspection overhead RECORD vs MITIGATION)
- Mode switching for A/B measurement deferred (shared WAF); not run → NT note.

## WAF-189 (Paranoia/LibInjection/signature overhead)
- Paranoia level (LOW), signature validation and response inspection toggles exist. Comparative
  measurement not run (config churn on shared WAF) → PP note.

## WAF-190 (rule-count/regex complexity impact)
- No synthetic rule ramp executed; observable baseline above → PP note.

## WAF-191 (large request/response)
- POST 1 MB body x5 → average **152 ms** (min 135, max 170 ms). OK.

## WAF-192 (TLS handshake / keep-alive performance)
- TLS appconnect, 20 connects: avg **22.2 ms**, min 13.6 ms, max 48.8 ms. OK.

## WAF-194 (concurrency ramp)
- Sequential burst of 30 requests earlier (WAF-071) passed without drops. True concurrent ramp
  tooling unavailable on this client; bounded target not exercised → PP note.

## WAF-195 (configuration deployment under traffic)
- GUI saves deployed while traffic continued (no outage observed during config saves this session);
  note that some config changes did not affect live data paths (see env/listener_routing_notes.md).

## Evidence files
- WAF-187_http_latency.txt, WAF-191_large_body.txt, WAF-192_tls_handshake.txt

## Status: 187 PP (baseline captured) · 188 NT · 189 PP · 190 PP · 191 P · 192 P · 194 PP · 195 PP
- WAF CPU/RAM-side numbers are Batch-2 (SSH) items — pending.
