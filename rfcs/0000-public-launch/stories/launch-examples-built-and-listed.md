---
title: "Examples: all nine are listed on the site and built in CI"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: surfaces
packages: ["website", "scripts"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`examples/` on main (2026-12-04) has nine apps: browser-sqlite, chatter, cloudflare-worker, conduit, electron-writebook, homepage, react-native-notes, serverless-lambda and twitter-clone. `packages/website/docs/examples.md` lists three of them (conduit, serverless-lambda, cloudflare-worker). `.github/workflows/ci.yml` names only `examples/homepage`, so the other eight can break on main with nothing going red. A visitor from HN who clones an example that no longer builds is the same miss as a stale guide.

## Acceptance criteria

- [ ] `docs/examples.md` lists every example, generated from `examples/*/README.md` or checked against the directory listing.
- [ ] CI builds every example on each change to a package it depends on. Typechecking and building is enough; deploys stay manual.
- [ ] An example that cannot build in CI (for example, react-native-notes needing a device toolchain) says so in its README and on the site.
