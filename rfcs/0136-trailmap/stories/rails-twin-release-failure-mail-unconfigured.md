---
title: "trailmap-rails: a failed release task mails nobody (no EMAIL/SMTP_ADDRESS, relay network not on the release container)"
status: in-progress
updated: 2026-12-04
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#243
claim: "2026-12-04T17:46:18Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: null
closed-reason: null
---

## Context

trailmap#234 proved `bin/release`'s failure mail on a real refused release, for the trails app, and fixed the two things that stopped it (the relay's network was not on the release container; STARTTLS was required of a relay that offers none).

The Rails twin runs the same wrapper (`rails/Procfile`: `release: ../bin/release bin/rails db:prepare`) and gets no mail at all. Checked on the box on 2026-12-02:

- `dokku config:keys trailmap-rails` has no `EMAIL` and no `SMTP_ADDRESS`, so `bin/release:18` skips the mail silently.
- `dokku network:report trailmap-rails --network-attach-post-create` is empty, so with the settings added the release container still could not resolve `dokku.mail.default` (docs/deploy.md, "The release container is on `attach-post-create` networks only").

A failed `trailmap-rails` release is therefore as silent as trailmap#180 found the trails app's to be. `docs/deploy-rails.md` does not mention the mail settings or the network.

`scripts/drill-release-alert.sh` cannot check it: `PROD_APP=trailmap` is fixed and previews are built from the trails app only.

## Acceptance criteria

- `trailmap-rails` has `EMAIL`, `SMTP_ADDRESS` and `SMTP_PORT`, and `attach-post-create dokku.mail.default`; `docs/deploy-rails.md` records both, with the reason, as `docs/deploy.md` does.
- One failing `trailmap-rails` release task (a throwing migration, pushed to a scratch dokku app built from `rails/` with those settings, or the drill extended to take the app and build context) produces the mail, the relay logs `status=sent`, and the previous container keeps its id.
- Or: a recorded decision in `rails/DEVIATIONS.md` that the twin's release failures are deliberately not mailed.
