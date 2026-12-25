---
title: "Vendor letter_opener and launchy, and create @blazetrails/letter-opener"
status: done
updated: 2026-12-24
rfc: "0424-devise-gallery-example"
cluster: letter-opener
packages: ["letter-opener"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11826
claim: "2026-12-24T22:41:11Z"
assignee: "letter-opener-package-setup"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 4. Both gems are vendored
from their GitHub tags: letter_opener `v1.10.0` and launchy `v3.1.1`.
`packages/omniauth-openid` is the precedent for a package with an npm package standing in
for a vendored gem: see its `parity.config.ts` and its `omniauth-openid` and `ruby-openid`
entries in `vendor/sources.ts`.

`lib/letter_opener.rb` (15 lines) autoloads the three classes and defines `configuration`
and `configure`. `lib/letter_opener/configuration.rb` (11 lines) sets the default location
to `tmp/letter_opener` (here `tmp/letter-opener`, since a directory a user sees is
kebab-case) under the app root, when there is an app.

## Acceptance criteria

- [ ] `vendor/sources.ts` and `sources.lock.json` hold both gems, and `LICENSES.md` lists
      them (MIT and ISC).
- [ ] `packages/letter-opener` is a published package that depends on `open`, and is
      enrolled in `parity:api` and `parity:test`.
- [ ] `parity.config.ts` lists both sources. All 14 launchy library files, and its specs,
      are covered by `PERMANENT` `unportedFiles` rows naming what replaces them.
- [ ] `letter_opener.rb` and `configuration.rb` are ported. With no app root, `location`
      is unset, as in Ruby.
- [ ] `pnpm guards` passes.
