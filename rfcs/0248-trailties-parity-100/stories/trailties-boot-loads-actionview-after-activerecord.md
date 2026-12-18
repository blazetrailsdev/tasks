---
title: "trailties-boot-loads-actionview-after-activerecord"
status: closed
updated: 2026-12-18
rfc: "0248-trailties-parity-100"
cluster: null
packages: []
deps:
  - actionpack-loads-actionview-only-at-call-time
deps-rfc: []
est-loc: null
priority: null
pr: trails#11257
claim: "2026-12-08T11:55:46Z"
assignee: "trailties-boot-loads-actionview-after-activerecord"
blocked-by: null
closed-reason: "superseded by actionpack-loads-actionview-only-at-call-time, which holds both imports and the engine_test.rb:567 port"
---

## Context

Finding while working `trailties-test-railties-engine-rest` (`engine_test.rb:567`,
"i18n files have lower priority than application ones"). After boot `I18n.load_path` is
`active-support, active-model, action-view, active-record, …`; Rails has active_record before
action_view. Two imports load actionview before `trailties/active-record.ts` imports
`@blazetrails/activerecord`:

- `packages/trailties/lib/trailties/i18n.ts:7` statically imports `TranslationHelper`, where Rails
  names `ActionView::Helpers::TranslationHelper` only inside `on_load(:action_view)`
  (`activesupport/lib/active_support/i18n_railtie.rb:83-86`). Converging it needs an
  `ActionView.Helpers` / `Helpers.TranslationHelper` seat and a call-time read.
- `packages/trailties/lib/trails.ts:2` imports `./trailties/action-dispatch.js`, whose actionpack
  graph imports actionview; Rails' `action_dispatch/railtie.rb` does not load `action_view`.
  Fixing only the first import still leaves actionview ahead (verified).

## Acceptance criteria

- [ ] Neither import path loads `@blazetrails/actionview` before `trailties/active-record.ts` loads activerecord.
- [ ] "i18n files have lower priority than application ones" is ported into `engine.test.ts` and passes.
