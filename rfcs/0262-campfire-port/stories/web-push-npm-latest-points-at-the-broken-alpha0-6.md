---
title: "@blazetrails/web-push: npm latest points at alpha0.6, which cannot encrypt; the release neither moves latest nor smoke-tests a first publish"
status: in-progress
updated: 2026-12-13
rfc: "0262-campfire-port"
cluster: null
packages: ["web-push"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11396
claim: "2026-12-13T15:31:02Z"
assignee: "release-push-subscriptions"
blocked-by: null
closed-reason: null
---

## Problem

`npm view @blazetrails/web-push dist-tags` (2026-12-04) answers
`latest: 0.1.0-alpha0.6`, `alpha: 0.1.0-alpha0.7`. alpha0.6 was the package's
first publish, so npm gave it `latest`, and it cannot encrypt a payload:
`WebPush.payloadSend` throws `unknown pack directive 'H'`. A plain
`npm install @blazetrails/web-push` therefore installs a build that does not
work. alpha0.7 works (verified from the registry in trailmap#235: a real push
through FCM and through Mozilla's push service).

`.github/workflows/release.yml:40` publishes with
`pnpm -r publish --no-git-checks --provenance --tag "$tag"`, which only moves
`alpha`. Nothing moves or guards `latest` for a package whose first publish
happens in a later release than the others, and nothing ran the package from
the registry before or after publishing.

## Expected shape

- `latest` for `@blazetrails/web-push` does not point at alpha0.6 (move it to
  the current alpha, or whatever the other packages' `latest` policy is), and
  `0.1.0-alpha0.6` is `npm deprecate`d with a message naming alpha0.7.
- The release workflow leaves a newly added package's `latest` consistent with
  the rest of the set on its first publish, with a check that fails the
  release when any public package's dist-tags disagree with the others.
- A post-publish smoke check installs each newly published package from the
  registry and calls one real entry point (`WebPush.payloadSend` against a
  local stand-in), so a build that cannot run is caught by the release and not
  by the first application to install it.
