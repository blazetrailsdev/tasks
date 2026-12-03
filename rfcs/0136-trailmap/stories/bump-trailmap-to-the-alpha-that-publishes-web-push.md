---
title: "Bump trailmap to the first alpha that publishes @blazetrails/web-push"
status: blocked
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: ["web-push"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: "2026-12-03T15:41:33Z"
assignee: "browser-runtime-drop-isolation-source-only-allowlist"
blocked-by: "no alpha after 0.1.0-alpha0.6 is on npm; web-push is only published at the unusable 0.0.0-stage/alpha0.6. Needs a new trails tag cut by an npm org owner"
closed-reason: null
---

trailmap#235 adds `/push-test` on `@blazetrails/web-push`, and cannot install: the package is not on npm.

web-push merged in trails#11021, after the `v0.1.0-alpha0.6` tag. It needs `ruby-compat` from the same commit (`Net.HTTPRequestEntityTooLarge` is new there), so it cannot run beside alpha0.4 or alpha0.6.

## Acceptance criteria

- [ ] `@blazetrails/web-push` is published in an alpha cut from a commit that contains trails#11021. A new package needs `pnpm release:bootstrap` run by an npm org owner first. The bootstrap publishes at the last tag's version, so `web-push@0.1.0-alpha0.6` would depend on `ruby-compat@0.1.0-alpha0.6` and throw on every successful response; the first usable version is the next tag.
- [ ] Every `@blazetrails/*` version in trailmap's `package.json` moves to that alpha, with `pnpm install` and a regenerated `tmp/openapi.json`, and nothing else in the PR.
- [ ] trailmap#235 is rebased on it: its `@blazetrails/web-push` pin matches the alpha, `pnpm-lock.yaml` is updated, and its CI is green.
