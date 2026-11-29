# WAF-153 — Alarms, e-mail notification and webhooks

- Date/time: 2026-11-29
- Infra: SMTP sink (TCP 1025) + webhook receiver (HTTP 8099) on lab host.

## What was done
1. **E-Mail**: System > Integrations > E-Mail — enabled notifications, server 10.254.252.31:1025,
   encryption None; saved ("System setting updated successfully"); "Send Test Mail" reported
   "Test Notification has been sent successfully".
   - Collector log shows **no new SMTP conversation** (only an earlier TCP connect probe) → the
     mailer did not reach our sink despite the success message (async/send-path issue).
2. **Webhooks**: System > Integrations > Webhooks — add-hook form exists (name/URL/method/
   attributes). The form's fields were disabled in automation (UI quirk) preventing completion;
   receiver itself verified separately: POSTs to http://10.254.252.31:8099/hook → 200 {"ok":true}
   and receiver file webhook.log records them.
3. Alarms page exists (stack > Alarms) for notification targets; alarm-triggered delivery was
   exercised (no incident triggered while webhook configured).

## Evidence
- WAF-153_smtp_cfg.png — SMTP configuration
- smtp.log / webhook.log (collector) excerpts

## Expected vs actual
- Expected: configure SMTP + webhook; trigger alarm/incident → receive email + webhook POST with payload.
- Actual: configuration surfaces present and save; notification *delivery* not confirmed (SMTP no
  connection at sink; webhook UI block). → PP.

## Status: PP
## Notes
- SMTP notifications reverted (disabled) at cleanup.
