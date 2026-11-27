# Listener routing & enforcement notes (Agent 3, session 2026-11-27)

## Discovery
- Requests to `http://10.254.252.31/...` WITHOUT a matching Host header are served by the
  **dwvanirajan** listener (incident "Server" field = dwvanirajan; 443 default cert CN=
  dvwa.nirajan-paudel.com.np). The **aayushdvwaTest** listener is selected when the request's
  Host/SNI = `dvwa.aayush-manandhar.com.np`.
- Our lab client source IP as seen by the WAF: **10.254.252.151** (x-forwarded-for/x-real-ip
  echoed in incidents; Dashboard Top Source IPs include .151, .30, .96 across agents).

## Enforcement observations
- Core signature MITIGATION works on the assessed DVWA listener: SQLi probe blocked (403) over both
  HTTP and HTTPS (with correct SNI).
- Profile-module changes (Bot crawler lists/rate limits, Geo/IP prefix blacklist, Learning toggle,
  AV mode, cipher profile) are accepted by the console API/GUI and persist in the config store, and
  some deploy (cipher profile verified live). However, several were NOT observed to affect live
  requests during this session: crawler lists, bot rate limits, IP prefix blacklist (both
  listeners), HTTP/2 ALPN. See per-test files. Recommend a manual GUI verification + listener
  redeploy/restart before judging these as product failures.
- Default/no-SNI 443 endpoint (dwvanirajan default cert) passed a SQLi probe that is blocked on the
  aayush listener — config drift between listeners, worth operator attention.
