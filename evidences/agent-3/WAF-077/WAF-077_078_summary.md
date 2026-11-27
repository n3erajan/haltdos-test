# WAF-077 / 078 — Human verification challenge types, thresholds and difficulty

- Date/time: 2026-11-27
- Listener: aayushdvwaTest (DVWA), DEFAULT profile — advance > challenge_setup

## What was done
- Challenge-Response page exposes:
  - **Captcha** thresholds: failed count 3, unanswered count 3
  - **Crypto (proof-of-work) challenge** thresholds: failed 3, unanswered 3
  - **Failed Challenge Threshold**: 3 attempts then action = **Temporary Blacklist Src IP**
  - **Crypto Challenge difficulty**: 1..10 (default 1)
- Challenge types therefore: CAPTCHA and CRYPTO challenge (PoW); also SEND CAPTCHA / SEND CRYPTO
  CHALLENGE as Tor/proxy/reputation actions (see WAF-072/073/074).

## Evidence
- WAF-077_challenge_setup.png — Challenge-Response page with thresholds + difficulty

## Expected vs actual
- Expected: challenges can be served to clients and behavior configured by thresholds/difficulty.
- Actual: configuration surface present and complete (P for feature/config). Serving live challenges
  requires bot-classified traffic (fingerprint/token engine); not triggered with plain HTTP in lab (PP).

## Status: PP
## Notes
- Failed-challenge action (temporary blacklist) links challenge flow to WAF-087 temp blacklist.
