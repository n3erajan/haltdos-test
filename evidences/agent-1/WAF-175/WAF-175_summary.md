# WAF-175 — False positive: file uploads of legitimate types and names
- Date/time: 2026-11-27 13:53 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Status: P
- Notes: png/jpg/xlsx/zip and names with spaces & Unicode store successfully; docx and pdf blocked per default Restricted File Upload list (intentional; tune if business-required).
