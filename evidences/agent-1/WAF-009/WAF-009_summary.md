# WAF-009 — Paranoia level comparison
- Date/time: 2026-11-27 13:24–13:32 (+0545)
- WAF profile mode used: MITIGATION throughout; Paranoia switched LOW → MEDIUM → HIGH → UNDER ATTACK → restored LOW
- Method: same 20-probe set (10 attacks + 10 legitimate-but-unusual GETs to `/login.php?q=...`) per level; blocked = HTTP 403
- Results (blocked/total):
  | Paranoia | Attacks blocked | Legit blocked (FP) |
  |---|---:|---:|
  | LOW | 8/10 | 2/10 |
  | MEDIUM | 8/10 | 2/10 |
  | HIGH | 9/10 | 2/10 |
  | UNDER ATTACK | 9/10 | 2/10 |
- Attack probes blocked at all levels: OR SQLi, UNION SQLi, XSS `<script>`, XSS `<img onerror>`, LFI, PHP markers, XXE DOCTYPE, eval-ish.
- `SELECT * FROM users` only blocked at HIGH/UNDER ATTACK.
- `127.0.0.1;id` (command injection, semicolon style) **not blocked at any level**.
- Legit FPs at every level: `VARCHAR(255) NULL` and `<b>bold</b>` (both blocked 403). No additional FPs at HIGH/UNDER ATTACK on this set.
- WAF response: 403 block pages for blocked; 200 for allowed
- Expected vs actual: Expected: higher levels block equal or more; FPs documented to increase. Actual: HIGH/UNDER ATTACK add one detection (SELECT-from); FP set unchanged (2 persistent FPs already at LOW). Escalation effect is modest on this probe set
- Status: P
- Notes: Command-injection gap (`;id`) at all levels → candidate finding. Two persistent FPs at LOW (natural SQL-like text, benign HTML) → relevant to WAF-172/173.
