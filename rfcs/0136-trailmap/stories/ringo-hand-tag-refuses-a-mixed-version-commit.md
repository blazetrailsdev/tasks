---
title: "Tag & push by hand refuses a commit whose packages are not all at the release version"
status: draft
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

**Repo:** ringo (btwebooks `webhook/releases.go` at 20cc555), and the button's text in trailmap.

`release-tag.yml` refuses to tag a commit on which a public package is not at the release version. trailmap's "Tag & push by hand" posts ringo's `release/tag`, whose `releaseTagScript` (`webhook/releases.go:645-653`) tags the release PR's merge commit with no such check.

On 2026-12-22 at 19:32:12 UTC `release-tag.yml` refused 7152dbd754 for v0.1.0-alpha0.17, because `packages/devise-security` and `packages/rails-email-validator` were at alpha0.16. At 19:33:56 the hand tag was pushed on that same commit. `release.yml` failed on it, and the tag had to be deleted before the release could go on. `docs/releasing.md` now says not to tag such a commit by hand, but the button still does it.

trailmap#289 does the page's half: it reads `release-tag.yml`'s refusal and shows the recovery instead of the button. ringo's check is still to do.

## Acceptance criteria

- `releaseTagScript` runs the same version check as `release-tag.yml` on the commit it is about to tag. If a package differs, it pushes nothing, fails the Tag step, and names the packages in a `::release-error`.
- That message points to the recovery in `docs/releasing.md`: a second `pnpm release:version` PR.
- When the Tag step failed on that check, trailmap's run page shows that recovery instead of the hand-tag button.
- A test covers the refusal and a commit with matching versions.
