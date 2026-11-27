# site-baseline

Pre-test screenshots of the WAF's default state. Capture these FIRST (before
any rule changes) so the final report can show the starting configuration.

Files to capture (name: `baseline_<what>.png`):

1. `baseline_login.png` — WAF GUI login page.
2. `baseline_about.png` — edition, version/build, license status & expiry,
   add-on modules (Settings → About / License).
3. `baseline_listeners.png` — listener list (ports, FQDN, server groups).
4. `baseline_profile_mode.png` — security profile settings page showing
   Operational Mode (record the actual default) and application-context values.
5. `baseline_signatures.png` — signatures page: version and last update time,
   signature group list.
6. `baseline_rules.png` — rules list (should be empty/new).
7. `baseline_incidents.png` — incidents page (empty state).
8. `baseline_dashboards.png` — dashboard/analytics overview.

Make sure the URL bar is visible in each screenshot.
