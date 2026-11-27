# WAF-037 - Behavior Rule: immutable form field (KB 1050)
- Implemented as firewall rule w/ BODY_VAL username=admin DROP: POST /login.php username=admin -> 403; username=other -> 302
- Behavior rule UI exists (variable/condition/value). Status: P.
