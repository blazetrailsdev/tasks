---
title: "converge-arity-mismatches-the-gate-seeded"
status: in-progress
updated: 2026-12-28
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11989
claim: "2026-12-28T14:20:17Z"
assignee: "a-ruby-writer-that-only-assigns-is-not-paired"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:arity` (trails#11933) gates 34 arity mismatches. 21 belong to
`arity-rows-surfaced-by-file-scoped-candidates`. These 13 had no story:

- Likely comparer pairings, to confirm first:
  - activerecord `release`: the row pairs `release(conn, owner_thread)` with
    `connection-adapters/abstract/connection-pool.ts:181` `release()`, whose
    counterpart is `Lease#release()` (`abstract/connection_pool.rb:167`).
  - redis `pipeline.ts:140` `_set(object)` is `Future#_set`, paired with
    `Strings#set` (`redis/commands/strings.rb:182`).
  - redis `_client()` in `pipeline.rb` and `redis.rb`, paired with
    `Server#client(subcommand, *args)` (`redis/commands/server.rb:39`).
  - actionview `fieldErrorProc`, static and instance (`base.ts:77-78`): a
    `cattr_accessor` whose value is a Proc (`action_view/base.rb:162`).
  - state-machines `machine.ts:100` `_isInitializeState`, a field, paired with
    `initialize_state?(object)`.
- Port signatures that differ:
  - actiondispatch `system-test-case.ts:85` `startApplication(vitest, viteModule, playwright)`
    against `start_application()` (`system_test_case.rb:128`).
  - inertia `devtools/source-locator.ts:129` `collectKeyLines(call, root)` against
    `collect_key_lines(call)` (`source_locator.rb:75`).
  - inertia `renderer.ts:262` `startRecording(..., callerLocations)` against
    `start_recording(shared, passed_props, deep_merge)` (`renderer.rb:89`).
  - state-machines `machine/parsing.ts:27` `parseCallbackArguments(args)` against
    `parse_callback_arguments(args, options)`.
  - state-machines-activerecord `integrations/active-record/errors.ts:26`
    `buildMessage(object, machine, from, to)` against `build_message(object)`.
  - state-machines-audit-trail `audit-trail/journal.ts:22` constructor
    `({ namespace, to })` against an `initialize()` taking no arguments.

## Acceptance criteria

- [ ] Each comparer pairing is fixed in `packages/parity/lib/api-compare/`, or
      shown to be a real deviation and converged.
- [ ] Each differing signature takes Rails' parameters.
- [ ] `pnpm parity:api:arity:tighten` retires these 13 from the marks.
