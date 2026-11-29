# WAF-173 — False positive: rich text / HTML editor content
- Date/time: 2026-11-27 13:50 (+0545)
- WAF profile mode used: MITIGATION (paranoia LOW)
- Status: F
- Notes: Rich-text/editor content blocked: `<p><b>Hello</b> <a href=...>link</a></p>` (403), data-URI img (403), code snippet `for (i=0;i<n;i++)` (403). Heavy FP for HTML-editor content; tune per plan with a narrowly scoped whitelist rule.
