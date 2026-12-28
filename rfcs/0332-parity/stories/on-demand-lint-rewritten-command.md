---
title: "parity lint:rewritten takes a commit range, and CONTRIBUTING's rebase fallback uses it"
status: ready
updated: 2026-07-30
rfc: "0332-parity"
packages: ["parity"]
cluster: null
deps: []
deps-rfc: []
est-loc: 60
priority: 10
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

After a rebase, a git hook runs `parity lint:rewritten` on the commit pairs git gives it, and the script lints the files each replayed commit touched. When the hook did not run, CONTRIBUTING.md's "Manual fallback" (`:196-211`) gives a hand-written `git diff ORIG_HEAD..HEAD | xargs eslint` pipeline. That pipeline has its own copy of the extension list and the empty-input guard, and it also lints files that only upstream changed.

`parity lint:rewritten merge` cannot replace it. `packages/parity/lib/lint-rewritten-files.sh` reads the one pair `ORIG_HEAD HEAD`, ignores the old sha and lints `HEAD^!`. That is right after a merge. After a rebase of several commits it covers only the last one.

## Acceptance criteria

- `parity lint:rewritten` takes a commit range, such as `origin/main..HEAD`, and lints the files of every commit in it, with the script's own extension list, deleted-file check and empty-input guard.
- A test in `packages/parity/test/lint-rewritten-files.test.ts` runs it over a branch of three commits that touch different files, and all three files are linted.
- The hook modes (`rebase`, `amend`, `merge`) behave as before.
- The manual fallback in CONTRIBUTING.md uses the range form, and the inline pipeline is gone.
- Step 2 there, which reads each changed file again against the new base, stays.
