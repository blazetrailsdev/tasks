---
title: "trails-tsc-views forwards to trails-tsc with a deprecation notice; framework scripts move over"
status: draft
updated: 2026-11-30
rfc: "0000-trails-tsc-one-cli"
cluster: one-cli
packages: [trails-tsc]
deps: [trails-tsc-build-and-dev-subcommands]
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`trails-tsc-views` is called by the `build:templates` scripts in actionpack,
actionmailbox, actiontext and trailties, by `examples/homepage/scripts/check-hero.mjs`,
and by electron-writebook's `build:views` and `typecheck`.

## Acceptance criteria

- [ ] `trails-tsc-views <cmd>` prints one deprecation line on stderr and
      forwards to the equivalent `trails-tsc` subcommand.
- [ ] Every in-repo caller uses `trails-tsc`.
- [ ] `grep -r trails-tsc-views packages/*/package.json examples/*/package.json`
      returns 0 matches.
