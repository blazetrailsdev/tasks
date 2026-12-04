---
title: "converge-assertion-receipts-added-since-rails-8-0-2"
status: closed
updated: 2026-12-04
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-04T15:56:23Z"
assignee: "converge-assertion-receipts-added-since-rails-8-0-2"
blocked-by: null
closed-reason: "PERMANENT: each of the 18 receipts cites a ratified section (packages/actionpack/CLAUDE.md 'DOM testing is HTML5 only'; CLAUDE.md 'A String has no encoding tag either' and 'Runtime facts Node does not expose'; packages/activerecord/CLAUDE.md 'Schema reflection peeks at a warm cache'; packages/trailties/CLAUDE.md 'A Gemfile is a package.json' and 'A generated file is TypeScript'); operator ruled them permanent 2026-12-04."
---

## Context

RFC 0191's close-out (`retire-the-rails-ledger-and-prune-v8-0-2`, trails#11085)
requires that no assertion baseline is wider than at the `rails-8.0.2` tag.
Counted by `kind:` entries, `scripts/test-compare/assertion-receipts/` at the tag
against `packages/parity/lib/test-compare/assertion-receipts/` now:
actioncontroller 5→6, actionview 23→25, activesupport 16→23, trailties 43→51
(+18). The operator ruled on 2026-12-04 that these converge rather than be
ratified. Five of the trailties rows are also tracked by
`trailties-five-assertion-receipts-cite-no-ratified-section`.

## Acceptance criteria

- [ ] Each of the 18 receipts added since `rails-8.0.2` in these four packages
      is removed by porting the dropped Rails assertion, or shown to cite a
      section ratified in CLAUDE.md (§ "Ruby Strings are JS string primitives",
      § "Runtime facts Node does not expose").
- [ ] Per-package receipt counts are at or below the tag's: 5, 23, 16, 43.
