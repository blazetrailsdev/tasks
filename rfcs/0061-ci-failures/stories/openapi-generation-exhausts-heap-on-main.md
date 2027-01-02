---
title: "OpenAPI generation exhausts the heap on main"
status: closed
updated: 2027-01-02
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Duplicate of red-0f7aee79, fixed by trails#12206: openapi-record.test.ts and the homepage's check:openapi both pass at the default heap on main 3d055ba5a7, peaking near 1 GB"
---

## Context

Main is red. Two CI jobs run out of memory at the default 4 GB heap while
generating OpenAPI types for a real record's `asJson`:

- `trails-tsc Tests`, in `packages/trails-tsc/test/plugins/openapi-record.test.ts`
  ("types a body from a record's asJson").
- `Website`, in `pnpm --filter @blazetrails/example-homepage check:openapi`
  (`bin/trails openapi --output openapi.json --client --check`).

Both end in `FATAL ERROR: Ineffective mark-compacts near heap limit`. The first
then reports `Worker exited unexpectedly with signal SIGABRT`. Every PR whose CI
merges with main and runs these jobs fails.

| Commit                                       | Where   | Result                                       |
| -------------------------------------------- | ------- | -------------------------------------------- |
| `1163c1fe47` (main)                          | CI      | `trails-tsc Tests` passes, `Website` skipped |
| `0f7aee79a9` (main)                          | CI      | `trails-tsc Tests` out of memory             |
| `7d9ce4ac03` (main)                          | locally | both out of memory, about 4.4 GB RSS         |
| trails#12192 rebased on `4625f71a2f`         | locally | both out of memory                           |
| trails#12192 at `390f56e7ba`, an older merge | CI      | both pass                                    |

The CI runs are 53233667759 (main) and 53235121149 (trails#12192).

Only trails#12194 (`91bcdf0238`) and trails#12196 (`0f7aee79a9`) landed between
the passing and the failing main commit. trails#12194 is the suspect, not yet
tested alone: it widens `PrimaryKeyScalar` to every type of `ATTRIBUTE_TYPE_MAP`,
so `Base#id` is a much larger union.

The same symptom was fixed once, in trails#10993
(`openapi-generator-exhausts-heap-on-real-record-asjson`). The generator's entry
is `openapiDocument` in `packages/trails-tsc/lib/plugins/openapi.ts`.

To reproduce, after `pnpm typecheck` has built `dist`:

```bash
pnpm exec vitest run packages/trails-tsc/test/plugins/openapi-record.test.ts
pnpm --filter @blazetrails/example-homepage check:openapi
```

## Acceptance criteria

- [ ] The commit that broke main is confirmed by running the check on it and on
      its parent.
- [ ] The step whose memory grows is named, and fixed at its cause. Raising the
      heap limit, or skipping or narrowing the test or the check, does not count.
- [ ] `openapi-record.test.ts` and the homepage's `check:openapi` pass at the
      default heap size, with the peak memory before and after in the PR body.
- [ ] The behavior trails#12194 shipped for a non-scalar primary key still
      type-checks, or the PR body says what changed and why.
- [ ] A test fails on the unfixed code without needing 4 GB to do it, if the
      cause allows one.
