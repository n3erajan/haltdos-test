# Evidence store — structure & naming conventions

Objective: keep evidence structured so the final report docx can be assembled
directly from this folder + `TRACKER.md`.

## Layout

```
evidences/
├── site-baseline/          # pre-test WAF state (do first, shared)
├── agent-1/                # Agent 1 evidence
│   └── WAF-004/
│       ├── WAF-004_request_curl.txt        # request used (curl -i / Burp item)
│       ├── WAF-004_response.png            # response: block page / normal page
│       ├── WAF-004_incident.png            # incident event (rule ID, action, ts)
│       ├── WAF-004_settings.png            # settings page where feature was configured
│       ├── WAF-004_settings_fullpage.png   # FULL page screenshot INCLUDING the URL bar
│       └── WAF-004_summary.md              # short per-test evidence summary
├── agent-2/
└── agent-3/
```

## Naming rules

- Every file starts with the test ID, e.g. `WAF-014_...`.
- Suffixes by type: `.png` screenshots, `.txt` raw requests/responses
  (`curl -i`), `.md` summaries, `.csv/.json` exports, `.pcap` captures.
- Screenshots of configuration pages: capture BOTH (a) the specific control
  (rule/setting panel) and (b) the full page with the URL visible in the
  address bar — the team learns how to configure from these.
- Incident screenshots: include the rule ID, rule name, action, category
  (DROP/RECORD/ERROR/HEALTH/LOG), source IP and timestamp.

## Per-test evidence summary template (`<ID>_summary.md`)

```markdown
# WAF-XXX — <test title>
- Date/time:
- WAF profile mode used:
- Request(s) sent:
- WAF response (status/body/headers):
- Incident (rule ID/name/action/category):
- Origin reached? (Y/N — how determined):
- Expected vs actual:
- Status: P / F / PP / NA
- Notes:
```

## minimum evidence per test

1. The request you sent (txt).
2. The WAF response (screenshot/txt).
3. The incident/event in the WAF GUI (screenshot) when one is expected.
4. For any configuration change: settings screenshot(s) with URL.
5. A 2–5 line summary md.

## site-baseline (shared, done first)

Capture before any testing: WAF login page, About/License (edition & version),
listener list, profile operational mode, signatures page (version/update time),
rules list, incidents page (empty state). Name files `baseline_<what>.png`.
