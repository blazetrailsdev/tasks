---
title: "iseq-location-uncaught-exception-under-bun"
status: in-progress
updated: 2026-12-28
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11982
claim: "2026-12-28T16:57:23Z"
assignee: "iseq-location-uncaught-exception-under-bun"
blocked-by: null
closed-reason: null
---

## Context

`iseqLocation` (`packages/ruby-compat/lib/method.ts:158`, `Method#source_location`,
`vendor/ruby/v3.3.11/proc.c:1355`) reads a function's position through a
`node:inspector` `Session`. Its `Runtime.evaluate` callback destructures the
result without looking at the error (`method.ts:183`, `(_error, { result }) =>`),
and so does the nested `Runtime.getProperties` callback (`method.ts:187`).

Bun 1.4.5 has `node:inspector` and lets `connect()` succeed, but does not
implement `Runtime.evaluate`: it calls back asynchronously with
`ERR_INSPECTOR_COMMAND` ("'Runtime.evaluate' wasn't found") and `undefined`. The
callback then throws `TypeError: Cannot destructure property 'result' from null
or undefined value` as an uncaught exception, outside the caller's `try`. The
function itself has already returned `null`, which is its documented answer on
a platform that cannot tell.

It arrived with #11896 (2026-12-26). In the CI of release PR #11982, all 281 test
files of "Bun Tests (non-blocking) (1)" passed, but the job failed on 3 of these
uncaught exceptions, attributed to `packages/activerecord/test/cases/fixtures.test.ts`
(job 161853130137). `TestsWithoutAssertions`
(`packages/activesupport/lib/testing/tests-without-assertions.ts:10`) is a caller.

Reproduce:

    import { Session } from "node:inspector";
    const s = new Session(); s.connect();
    s.post("Runtime.evaluate", { expression: "1" }, (e, r) => console.log(String(e), r));

## Acceptance criteria

- Under Bun, `rbObjMethod(obj, "name").sourceLocation()` on a method with no
  recorded location returns `null` and raises no uncaught exception; the same
  holds where either inspector command calls back with an error.
- A test in `packages/ruby-compat/test/` covers the error callback and fails
  before the fix.
- `packages/activerecord/test/cases/fixtures.test.ts` finishes with no unhandled
  error under `bun --bun node_modules/vitest/vitest.mjs run`.
- Under Node the result is unchanged.
