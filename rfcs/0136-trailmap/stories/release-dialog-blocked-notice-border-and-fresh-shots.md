---
title: "release dialog: bordered refusal notice, and fresh dialog screenshots"
status: draft
updated: 2026-12-18
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap.

## Context

The last review of trailmap#280 left two non-blocking points open, because the PR hit its review-cycle limit:

- `.release-blocked` in `app/assets/stylesheets/application.css` (the New release dialog's red box giving why Start is refused) is a tinted box with no border. `docs/style-guide.md` ("Shape and space") says a notice is a tinted, bordered box.
- The dialog screenshots on the `screenshots/pr-280` branch (`dialog-desktop.png`, `dialog-taken-desktop.png`, `dialog-390.png`) were taken before the style-guide fix. They show an uppercase "VERSION" label and 18px/13px sizes that no longer ship.

## Acceptance criteria

- `.release-blocked` is a tinted box with a `1px solid` border in the style guide's notice colours, and `test/views/style-guide.test.ts` still passes.
- The PR that fixes it carries fresh dialog screenshots (desktop, a taken version, 390px) of the shipped styles.
