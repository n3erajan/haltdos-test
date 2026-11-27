# WAF-026 — Machine-learning zero-day detection

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA)

## What was done
- Located the machine-learning engine: listener Settings > Learning ("Specify the learning mode to enable / disable Machine Learning").
- Enabled Learning Mode = LEARNING ONLY (RECORD) to make the ML learner observe traffic.
- Sent benign traffic through the WAF; checked Observability for learned items.

## Evidence
- WAF-135_learning_settings_configured.png / WAF-135_learning_enabled.png — ML/learning controls
- WAF-135_observability_discovery.png — discovery UI (no learned rows yet)

## Expected vs actual
- Expected: ML engine flags unknown/zero-day behaviour without signatures.
- Actual: The ML learning module exists and can be enabled (P for feature presence).
  Actual zero-day detection/mitigation could not be demonstrated: learning mitigations require
  the Trigger Threshold (100,000 requests per URL) to be crossed, unreachable in this lab;
  no ML-derived incidents observed within the test window. Not a licensed-gap per se — the
  feature is present; volume is the blocker. → PP (feature present & enabled; detection not
  demonstrated at lab scale).

## Status: PP
## Notes
- If the operator can run a long soak with thousands of requests to a fresh URL, this test can be
  completed. Otherwise treat as "needs sustained-traffic validation".
- Learning Mode will be restored to LEARNING DISABLED at session end.
