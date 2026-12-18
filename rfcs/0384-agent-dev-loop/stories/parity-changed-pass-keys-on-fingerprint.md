---
title: "parity:changed keys a recorded pass on the file's fingerprint, not its blob"
status: done
updated: 2026-12-18
rfc: "0384-agent-dev-loop"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11543
claim: "2026-12-18T02:01:12Z"
assignee: "parity-changed-pass-keys-on-fingerprint"
blocked-by: null
closed-reason: null
---

## Context

trails#11536 added `packages/parity/lib/inert.ts`. `changesBetween` undoes only a change that is inert against the merge base, then `isCurrent()` (`packages/parity/lib/changed.ts`) compares the objects of that tree. A file that already has a code change is never inert. So a comment-only or citation-only edit on top of that change alters the file's blob and drops the unit's recorded pass, even though `fingerprint()` says no gate can see the edit. The same edit in `ruby-compat` or `activesupport` drops every unit's pass. Review rounds often touch only comments after the code is settled, and each of those rounds reruns the unit.

## Acceptance criteria

- [ ] A recorded pass keys a modified TypeScript file on its `fingerprint()`, not its blob. For example, `changesBetween` can write a blob of the fingerprint for each non-inert modified source file into the held tree.
- [ ] An edit to a file with a code change that leaves its fingerprint unchanged does not drop the recorded pass of its own unit, or, in `ruby-compat` / `activesupport`, of any other unit. `pre-push.ts` accepts the push.
- [ ] An edit that changes the fingerprint still drops the pass.
- [ ] Tests in `packages/parity/test/inert.test.ts` cover both cases.
