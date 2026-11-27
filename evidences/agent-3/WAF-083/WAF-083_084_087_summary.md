# WAF-083 / 084 / 087 — L7 flood/rate-limit, connection handling, temp blacklist & tarpit

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA) + dwvanirajan (default route)

## WAF-083 (L7 flood: controlled rate-limit validation)
- Bot rate-limit controls exist (maxBotRequestRate/burst/trackDuration). A 30-request burst from
  one IP did not trigger drops (see WAF-071). Flood protection therefore tied to the bot engine;
  not observed live → PP.

## WAF-084 (connection handling)
- Operational settings expose: Limit Max Connections (0 = unlimited), Client Keep-Alive Timeout,
  Upstream Keep-Alive Timeout, Max Requests per Connection (1000), Client Body Timeout (50s),
  Client Header Timeout (10s), Client Send Timeout (60s), Connection Pool Size (0). All configurable.
- Evidence: env/listener_operational_settings.png
- Status: P (surface/configuration); runtime limit behavior not stress-validated → PP.

## WAF-087 (temporary blacklist duration + tarpit)
- Profile settings: **Temporary Blacklist Duration** (seconds) field (GENERAL.tempBlacklistDuration).
- Security settings: **Tarpit Delay** (5s), **Tarpit Duration** (300s).
- Challenge-Response: Failed Challenge Action = Temporary Blacklist Src IP (options incl. Tarpit).
- Status: config P; live trigger path not exercised (would need challenge failure loop) → PP.

## Notes
- All controls are per-listener/profile; values restored to defaults after this batch.
