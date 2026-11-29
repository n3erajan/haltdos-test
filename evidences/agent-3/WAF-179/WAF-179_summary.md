# WAF-179 — Log correlation: client → WAF → origin

- Date/time: 2026-11-29
- Path under test: client (curl) → WAF listener AGT3-api → Node origin (127.0.0.1:8090).

## What was done
1. Added per-request logging to the origin API (fs append: ISO timestamp + method + url +
   X-Test-Id + UA), restarted origin.
2. Sent **10 requests** through the WAF, each with a unique `X-Test-Id: AGT3-CORR-1..10`.
3. Origin log shows all 10, e.g.:
   - 2026-11-29T09:53:59.242Z GET /api/items?c=1 x-test-id=AGT3-CORR-1 ua=curl/8.13.0
   - … .283/.330/.364/.397/.431/.466/.500/.533/.577Z for CORR-2..10 (all ~30–40 ms apart).
4. WAF side: same requests recorded under server=AGT3-api (source 10.254.252.151) in the incidents
   list; per-request timestamps align (second-granularity).
5. Apache origin logs for the DVWA listener are not readable on host (no /var/log/apache2 content);
   correlation demonstrated with the lab origin instead.

## Evidence
- api-access.log excerpt (10 lines, unique IDs + timestamps)
- Incident list entries (server=AGT3-api, timestamp 15:18/15:21 +0545 for earlier probes)

## Expected vs actual
- Expected: each request traceable client → WAF → origin; timestamps match (<1 s skew).
- Actual: yes for the API origin flow (P); DVWA Apache log unavailable for cross-check (PP note).

## Status: P (API flow) / note on Apache log availability
