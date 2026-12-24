---
title: "paper-trail: PaperTrail entry point, Config, and Request on IsolatedExecutionState"
status: in-progress
updated: 2026-12-24
rfc: "0415-paper-trail-gem-port"
cluster: paper-trail-core
packages: ["paper-trail"]
deps: ["paper-trail-serializers"]
deps-rfc: []
est-loc: 560
priority: null
pr: trails#11779
claim: "2026-12-24T01:08:54Z"
assignee: "paper-trail-config-and-request-store"
blocked-by: null
---

## Context

The heart of the `request_store` decision; RFC § Design 3 has the mapping, the code and
the receipts.

- The one `RequestStore` call is `lib/paper_trail/request.rb:129-133`; `with` is `:80-88`.
- `IsolatedExecutionState.fork` copies with `rbObjDup`, which is shallow
  (`packages/activesupport/lib/isolated-execution-state.ts`). Precedent for the call and
  its receipt: `packages/activerecord/lib/no-touching.ts:42`.
- `Config` takes the YAML serializer as its default, and `lib/paper_trail.rb` loads the
  JSON one; `paper-trail-serializers` adds both first.
- `Config` is a `Singleton` (`packages/ruby-compat/lib/singleton.ts:25`) and is
  process-wide, unlike `Request`.
- `enabled_for_#{model}` keys become `enabledFor` plus the class name
  (`enabledForWidget`), in the store and in the options of `with`.

Upstream files, in `vendor/paper-trail/v17.0.1/`:

- `lib/paper_trail.rb` (138 lines)
- `lib/paper_trail/config.rb` (41 lines)
- `lib/paper_trail/request.rb` (163 lines)

## Acceptance criteria

- [ ] The three files are ported, except what needs a file a later story adds. `enabled_for_model?` comes with `paper-trail-model-config`, `extend PaperTrail::Cleaner` with `paper-trail-cleaner-and-version-limit`, and the `require`s of `record_history`, `compatibility` and `frameworks/*` with the stories that port those files. `PaperTrail.request()` answers `Request`; with options and a block it runs `Request.with`.
- [ ] `Request.store` reads the `paper_trail` key and defaults to `{ enabled: true }`. `parity:api:calls` does not flag the missing `RequestStore.store` call, so the receipt is `packages/paper-trail/CLAUDE.md`, as in lograge.
- [ ] `Request.with` runs its body in `IsolatedExecutionState.fork`, starts with a deep copy, and carries `@inventedArm fork — PERMANENT`. No baseline row is added.
- [ ] In a `*.trails.test.ts` file: two overlapping `request({ whodunnit })` blocks each read their own value after an `await`, and the caller's value is unchanged throughout.
- [ ] In the same file: changing a nested key of `controllerInfo` inside a block does not reach the caller. The test fails if the deep copy is removed.
- [ ] A callable `whodunnit` survives the deep copy and is not called until `whodunnit` is read.
- [ ] A synchronous block's value is answered directly, as in Ruby; an async block answers a promise.
- [ ] `PaperTrail.serializer` is the YAML serializer by default and can be set to the JSON one.
- [ ] An invalid option raises `InvalidOption` with the gem's message, and leaves the caller's store as it was: `enabled` stays true and `whodunnit` is kept. So does a call with options and no block. The gem empties the store in both cases, and the operator ruled not to copy that (RFC Open question 3).
