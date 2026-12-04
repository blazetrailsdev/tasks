---
title: "release-alert-live-preview-check: neither criterion can hold on a preview as written"
status: done
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trailmap#234
claim: "2026-12-04T17:46:18Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Context

`release-alert-live-preview-check` (status `ready`) asks for a deliberately broken migration deployed to a dokku preview, with (1) the `bin/release` failure mail reaching `EMAIL` and (2) the preview's previous containers staying live. It was bundled into trailmap#232 and not run, because neither criterion can hold on a preview as `scripts/preview.sh` is written:

- A preview is given no `EMAIL` and no `SMTP_*` settings, by design, so `bin/release` has nowhere to send the mail.
- `scripts/preview.sh:253-255` runs `dokku ps:stop "$app"` when a migration directory's key changes (`migrationsKey`, lines 154 and 233-234), before the new release runs. A broken migration is a changed migration directory, so the old container is stopped by the script itself and "previous containers stay live" is false by construction.

The next worker to claim the story as written hits the same wall. Expected shape: a live check whose criteria describe something the box can actually do.

## Acceptance criteria

- Decide where the live check runs and record it in the story: a preview given a throwaway SMTP sink and `EMAIL` for the one run, or a scratch dokku app that is not a preview (so `preview.sh`'s stop-on-migration-change does not apply).
- Rewrite `release-alert-live-preview-check`'s acceptance criteria to match that decision, or close it in favour of this story.
- The check is run once for real: the mail's last lines of the failure are quoted in the PR body, and `docker ps` before and after shows the same container id serving the page.
- If previews stopping the old container on a migration change is itself unwanted, say so and file it separately; do not change `preview.sh` here.
