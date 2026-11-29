# WAF-140 — Session persistence

- Date/time: 2026-11-29 · Listener AGT1-lb

## What was done
- BALANCING schema includes sessionCookie, sessionDuration, maxConcurrentSessions — sticky-session
  fields exist. Enabling them requires group write (rejected, see WAF-139).
- Sticky behavior could not be exercised (no cookie-based pinning configured).

## Status: PP (config exists; not enableable in this session)
