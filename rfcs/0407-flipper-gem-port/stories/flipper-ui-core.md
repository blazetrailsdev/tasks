---
title: "flipper: port the UI entry, Action, Configuration, decorator and static files"
status: in-progress
updated: 2027-01-01
rfc: "0407-flipper-gem-port"
cluster: flipper-ui
packages: ["flipper"]
deps: ["flipper-middleware", "sanitize-transformers-and-entry"]
deps-rfc: []
est-loc: 610
priority: null
pr: trails#12164
claim: "2027-01-01T14:51:37Z"
assignee: "flipper-poller-and-poll-adapter"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 9. The files under `ui/public` (Bootstrap 5, Popper, the logo and
Flipper's own CSS and JS) ship unchanged. RFC Open question 4 recommends
turning the version check off by default; upstream has it on.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/ui.rb` (65 lines)
- `lib/flipper/ui/action.rb` (310 lines)
- `lib/flipper/ui/action_collection.rb` (20 lines)
- `lib/flipper/ui/configuration.rb` (168 lines)
- `lib/flipper/ui/error.rb` (10 lines)
- `lib/flipper/ui/middleware.rb` (67 lines)
- `lib/flipper/ui/sources.json` (5 lines)
- `lib/flipper/ui/util.rb` (67 lines)
- `lib/flipper/ui/configuration/option.rb` (12 lines)
- `lib/flipper/ui/decorators/feature.rb` (87 lines)
- `lib/flipper/ui/actions/file.rb` (21 lines)
- `lib/flipper-ui.rb` (1 lines)
- `spec/flipper/ui/actions/file_spec.rb` (21 lines, 2 examples)
- `spec/flipper/ui/util_spec.rb` (41 lines, 7 examples)

`build_app` (`spec/support/spec_helpers.rb:14-18`) and the `app` that `included`
sets are not in `packages/flipper/test/support/spec-helpers.ts` yet (trails PR 12051).

## Existing work

This story is written but not merged. It was left out of trails#12157 only for size.
The code is commit `ec3e55265b` on the local branch `flipper-ui-core-ecdc` of the
trails clone that all worktrees share. It is not pushed, and no PR is open for it.
Start from it: `git cherry-pick ec3e55265b` onto a branch from `main`.

- Its parent is an early commit of trails#12157, which has since been squash-merged, so
  cherry-pick this one commit and do not rebase the branch.
- Expect conflicts in `packages/flipper/CLAUDE.md` and `packages/app-parity/lib/ported-constants.json`
  (regenerate the second).
- Its tests, typecheck and the call and extra-surface gates passed before the split. They
  have not been rerun on current `main`.

## Acceptance criteria

- [ ] `build_app` ported to the spec helpers.
- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `version_check_enabled` defaults to `false`, recorded in
      `packages/flipper/CLAUDE.md` as a deliberate difference (or `true`, if
      the operator rules that way on Open question 4).
- [ ] The files under `ui/public` are byte-identical to upstream and excluded
      from formatting: the layout's `integrity` hashes come from
      `sources.json`.
- [ ] The Content-Security-Policy header is upstream's, and no page needs a
      looser one.
- [ ] `NOTICE` carries the Bootstrap and Popper licences.
