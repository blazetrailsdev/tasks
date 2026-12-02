---
title: "Gemfile.lock:<line> citations in vendor/sources.ts are checked against the vendored tree"
status: in-progress
updated: 2026-12-02
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11007
claim: "2026-12-02T11:26:40Z"
assignee: "gemfile-lock-citations-in-vendor-sources-are-checked-against-the-tree"
blocked-by: null
closed-reason: null
---

## Context

`pnpm vendor:recite` and `scripts/vendor-citations.test.ts` check only a
citation's version segment (`reciteText`, `scripts/vendor-recite.ts:71-91`).
trails#10999 put `vendor/sources.ts`, `vendor/sources.test.ts` and
`vendor/README.md` inside that gate, and re-reading them found what the gate
cannot see: with the version segment correct, four `Gemfile.lock:<line>`
citations named a line that had moved (rack-session 440 → 450, rack-test
443 → 453, rackup 445 → 455, sqlite3 603 → 625), two named a resolved version
that had changed (rack-session 2.1.0 → 2.1.1, sqlite3 2.6.0 → 2.7.3), and one
attributed `rack-session (>= 2.0.0, < 3)` to railties where
`vendor/rails/v8.0.5.2/Gemfile.lock:590` is sinatra's requirement. The runbook
(`vendor/README.md`, step 4) now tells the bumper to re-read them by hand.

Those citations have one mechanical shape: `vendor/rails/<v>/Gemfile.lock:<n>
resolves <gem> (<version>)` above a source's `ref`. The cited line in the
vendored tree is `<gem> (<version>)` indented four spaces, so the claim is checkable wherever
the tree is fetched.

## Acceptance criteria

- [ ] A test that runs where `vendor/rails/` is populated (not Preflight, which
      has no vendor tree) reads every `Gemfile.lock:<n> resolves <gem> (<version>)`
      citation in `vendor/sources.ts` and fails when line `<n>` of the active
      tree's `Gemfile.lock` is not `<gem> (<version>)`, naming the line that is.
- [ ] Citations in `vendor/sources.ts` that state a resolution in other words
      (`resolved to 3.1.20 by …Gemfile.lock:149`) are reworded to the one
      checked shape, or the check reads both.
- [ ] A fixture test covers a moved line and a changed version each being flagged.
- [ ] The runbook's re-read bullet in `vendor/README.md` names the check and
      keeps the hand re-read for the prose it cannot cover.
