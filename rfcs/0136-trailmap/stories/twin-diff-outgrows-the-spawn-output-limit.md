---
title: "twin-diff fails with no reason when ruby-ir.rb prints over 1 MB"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`scripts/twin-diff/cli.ts:84` runs `ruby-ir.rb` with `child.spawnSync("ruby", ..., { encoding: "utf8", env })`, so Node's default 1 MB `maxBuffer` applies. Run over all of `rails/app` on the box, the output passes that limit: `status` is null, `stderr` is empty, and the script stops at `:98` with `ruby-ir.rb failed:` and no reason. It failed the same way on `main` and on the branch of trailmap#308. With `maxBuffer` raised by a preload, both runs finished.

## Acceptance criteria

- [ ] `node_modules/.bin/tsx scripts/twin-diff/cli.ts` finishes over the whole of `rails/app` with no preload.
- [ ] A failure to run Ruby prints the spawn error (`ruby.error`) as well as `stderr`.
