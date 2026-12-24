---
title: "Chat: the seed's per-message call count comes down until db:seed runs in under 10 seconds"
status: in-progress
updated: 2026-12-24
rfc: "0262-campfire-port"
cluster: null
packages: ["activerecord", "activesupport", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11783
claim: "2026-12-24T01:17:15Z"
assignee: "chat-seed-fewer-calls-per-message"
blocked-by: null
closed-reason: null
---

## Context

`chat-seed-under-ten-seconds` shipped the framework cost it could isolate and did not reach
its 10 s target. Over three interleaved runs on a shared 24-thread box, `bin/trails db:seed`
went from 14.9 s to 13.9 s on average: about 4.5 s boot, 0.8 s before the messages, 8.6 s for
the 495 messages (about 17 ms each). This story carries the rest of the target.

What was measured on messages 200-300 (2026-12-23, Node 26.13.0):

- SQL is about 15 statements per message, the ones Rails issues, and about 1 s of the total.
- About 70,000 JS calls per message, with no function above 3% self time. Only 293 functions
  are ever optimized in the whole run: the seed ends while V8 is still warming up, so the
  lever is the number of calls, not one hot body.
- The most frequent calls per message: `Thread.current` 1,020
  (`packages/ruby-compat/lib/thread.ts:240`), `IsolatedExecutionState.scope` 550
  (`packages/activesupport/lib/isolated-execution-state.ts`), ruby-compat `hasKey` 670 (370 from
  `AttributeSet#[]`, `packages/activemodel/lib/attribute-set.ts`, 290 from the relation value
  readers, `packages/activerecord/lib/relation/query-methods.ts`), `rbObjClass` 660,
  `rbHash` 515, `rbFSend` 346, `rbObjRespondTo` 340.
- Callers that repeat an async-context read within one statement: the query cache readers
  (`connection-adapters/abstract/query-cache.ts`), `ConnectionPool#connectionLease`,
  the server-timing subscriber, and `Logger#localLevel`.
- About 730 megamorphic inline-cache misses per message remain, from class-side reads on
  the Active Record model constructors.

Rails counterparts of the two largest groups:
`vendor/rails/v8.1.4.1/activesupport/lib/active_support/isolated_execution_state.rb` and
`vendor/rails/v8.1.4.1/activemodel/lib/active_model/attribute_set.rb:15-17`.

Tried without effect: V8 flags (`--always-sparkplug`, `--no-maglev`, a 64 MB semi-space).
Boot has its own stories: `activestorage-boot-loads-only-configured-services` (about 0.3 s
here) and `boot-template-enables-compile-cache` (about 1 s).

## Acceptance criteria

- [ ] `bin/trails db:seed` in `examples/chat` on a freshly loaded development schema finishes
      in under 10 seconds
- [ ] The speedup is in the framework, not in the seed bypassing models
- [ ] The PR body gives before and after times from interleaved runs
