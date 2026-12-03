---
title: "The Gemfile.lock citation check covers vendor/README.md, vendor/sources.test.ts and requirement lines"
status: in-progress
updated: 2026-12-03
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 110
priority: null
pr: trails#11057
claim: "2026-12-03T17:18:02Z"
assignee: "gemfile-lock-citation-check-covers-readme-sources-test-and-requirement-lines"
blocked-by: null
closed-reason: null
---

## Context

trails#11007 added `scripts/vendor-lock-citations.ts` (`unresolvedLockCitations`),
which checks every `vendor/rails/<v>/Gemfile.lock:<n> resolves <gem> (<version>)`
citation in `vendor/sources.ts` against the fetched tree
(`scripts/vendor-lock-citations.test.ts`, the `lock-citations` gate in
rails-comparison). It reads that one shape in that one file. Three classes of
`Gemfile.lock:<line>` citation are still re-read by hand on every bump
(`vendor/README.md`, runbook step 4):

- `vendor/README.md` states resolutions in prose: "resolved to **1.17.0** by
  `vendor/rails/v8.0.5.2/Gemfile.lock:444`" (rack-cache, `:125`), zeitwerk
  **2.7.3** at `:698` (`:141`), bcrypt **3.1.20** at `:149` (`:151`), and the
  rack-session and rack-test sections (`:72`, `:93`).
- `vendor/sources.test.ts:64` and `:94` say "v2.1.1 is what
  `…Gemfile.lock:450` resolves" and "v2.2.0 is what `…Gemfile.lock:453`
  resolves", with the gem named only by the surrounding test.
- Requirement-line citations in `vendor/sources.ts`: sinatra's
  `rack-session (>= 2.0.0, < 3)` at `Gemfile.lock:590` (`sources.ts:267`) and
  railties' `rackup (>= 1.0.0)` at `Gemfile.lock:93` (`sources.ts:367`). These
  lines are indented six spaces under the requiring gem, and the trails#10999
  re-read found one attributed to the wrong gem.

## Acceptance criteria

- [ ] The citations in `vendor/README.md` and `vendor/sources.test.ts` are
      reworded to the checked `resolves <gem> (<version>)` shape, and the tree
      test reads those two files as well as `vendor/sources.ts`.
- [ ] A requirement citation has one checked shape (for example
      `Gemfile.lock:<n> requires <gem> (<requirement>)`), verified as line
      `<n>` being `<gem> (<requirement>)` indented six spaces; the two in
      `vendor/sources.ts` use it.
- [ ] Fixture tests cover a stale requirement line and a stale citation in a
      Markdown file.
- [ ] The `>= 13` floor in the tree test is raised to the new count, and the
      runbook bullet in `vendor/README.md` is narrowed to what is still read
      by hand.
