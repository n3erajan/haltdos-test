# WAF-133 — Security profile management: create, clone, assign, share

- Date/time: 2026-11-27
- WAF profile mode used: DEFAULT profile = MITIGATION (set as baseline this session; was RECORD)
- Listener: aayushdvwaTest (DVWA) — Security Profiles

## What was done
1. **Create**: Added profile `AGT3-website-profile` (type WEBSITE, priority 5, URI condition `/agt3site*`).
   - Result: created with id `cputb7laagruwka2`, status RECORD (new profiles default to RECORD), type WEBSITE.
2. **Clone**: Added profile `AGT3-clone-of-default` using the "Reference" = DEFAULT option (copy from existing profile).
   - Result: created with id `hgsgvyjaf2lykmpq`, status MITIGATION, type WEB SERVICE — i.e. it inherited DEFAULT's operational mode and app type, confirming reference/clone copies source settings.
3. **Assign**: A profile is bound to traffic via its conditions (URI / Country / Source IP / Destination Port). Both profiles appear in the listener's profile table with their conditions; they are evaluated by priority (DEFAULT=0, AGT3-website-profile=5, AGT3-clone-of-default=6).
4. **Share**: No cross-stack / cross-listener "share" control was found in this build (profiles are per-listener). Could not verify a share feature — see notes.

## Evidence
- WAF-133_add_profile_form_filled.png — add-profile form filled (name/priority/URI condition)
- WAF-133_profiles_list_after_create.png — table showing DEFAULT + AGT3-website-profile
- WAF-133_clone_form_filled.png — clone form with Reference=DEFAULT + URI `/agt3clone*`
- WAF-133_profiles_list_final.png — final table with all three profiles (URL visible)

## Expected vs actual
- Expected: profiles can be created, cloned, assigned to traffic, and shared.
- Actual: create P, clone P, assign P (condition-based, priority-ordered). Share: not exposed in GUI → not verifiable (note).

## Status: PP (create/clone/assign pass; share feature absent in UI)
## Notes
- New standalone profiles default to Operational Mode = RECORD; cloning from DEFAULT copies MITIGATION.
- Test profiles `AGT3-website-profile` and `AGT3-clone-of-default` will be deleted at session end (cleanup).
