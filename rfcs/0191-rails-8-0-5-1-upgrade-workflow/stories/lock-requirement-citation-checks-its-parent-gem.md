---
title: "A Gemfile.lock requirement citation checks the gem it sits under"
status: done
updated: 2026-12-04
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11093
claim: "2026-12-04T15:06:02Z"
assignee: "converge-assertion-receipts-added-since-rails-8-0-2"
blocked-by: null
closed-reason: null
---

## Context

trails#11057 added the `Gemfile.lock:<n> requires <gem> (<requirement>)` citation
shape to `packages/parity/lib/vendor-lock-citations.ts`. It checks only that line
`<n>` is the six-space-indented entry, not which gem declares it. The prose names
the parent gem by hand ("sinatra's … :590", `vendor/sources.ts:266-267`; "railties:
… :93", `:366-367`), and the trails#10999 re-read found one requirement attributed
to the wrong gem. `vendor/README.md`'s runbook bullet still lists "which gem a
requirement line sits under" as a hand re-read. In `vendor/rails/v8.0.5.2/Gemfile.lock`,
`:590` sits under `sinatra (4.1.1)` (`:585`), and `:93` under `railties (8.0.5.2)` (`:89`).

## Acceptance criteria

- [ ] The requirement shape names its parent, e.g. `Gemfile.lock:<n> requires <gem> (<req>) under <parent>`,
      verified as the nearest preceding four-space line being `<parent> (`.
- [ ] The two citations in `vendor/sources.ts` use it; a fixture test covers a wrong parent.
- [ ] The runbook bullet drops the parent-gem hand re-read.
