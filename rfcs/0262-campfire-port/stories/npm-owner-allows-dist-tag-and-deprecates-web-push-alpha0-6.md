---
title: "npm owner: allow dist-tag on every Trusted Publisher, and deprecate web-push alpha0.6"
status: blocked
updated: 2026-12-14
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-14T18:56:04Z"
assignee: "electron-writebook-serves-assets-through-vite"
blocked-by: "waits on the npm org owner (2FA): allow 'npm dist-tag' for the Trusted Publisher on each @blazetrails package; and on release-registry-check-fails-on-ignored-build-scripts, which skipped the latest job on alpha0.13. Already met: web-push alpha0.6 is deprecated and its latest is alpha0.12. Most other packages' latest is still alpha0.1."
closed-reason: null
---

## Context

trails#11396 makes the release workflow move every package's `latest` to the released alpha (`.github/workflows/release.yml`, jobs `latest` and `dist-tags`; `docs/releasing.md`, "Dist-tags"). Three steps need an owner of the `blazetrails` npm org, logged in with 2FA, and no workflow or agent can do them. On 2026-12-13 the registry answers `latest: 0.1.0-alpha0.6` for `@blazetrails/web-push`, a build whose `WebPush.payloadSend` throws `unknown pack directive 'H'`, and the other packages' `latest` is anywhere from alpha0.1 to alpha0.10.

Until the "Allow npm dist-tag" permission is on, each alpha still publishes, but the "Point latest at the alpha" and "Dist-tags agree" jobs fail and the release run ends red. The permission is off by default and `npm trust` (npm 12.2.3) has no flag for it.

## Acceptance criteria

- "Allow npm dist-tag" is on for the Trusted Publisher of every public `@blazetrails/*` package (npmjs.com, package settings).
- `npm view @blazetrails/web-push dist-tags.latest` is not `0.1.0-alpha0.6`: `npm dist-tag add @blazetrails/web-push@0.1.0-alpha0.12 latest`, or the next release's `latest` job.
- `npm view @blazetrails/web-push@0.1.0-alpha0.6 deprecated` names alpha0.7: `npm deprecate @blazetrails/web-push@0.1.0-alpha0.6 "Cannot encrypt a payload; use 0.1.0-alpha0.7 or later"`.
- `scripts/release/dist-tags-check.sh <version>` passes for the newest release.
