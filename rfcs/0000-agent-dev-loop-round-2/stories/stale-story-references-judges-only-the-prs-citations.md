---
title: "CI: a PR fails stale-story-references only for a citation it adds"
status: draft
updated: 2026-12-21
rfc: "0000-agent-dev-loop-round-2"
cluster: ci-blast-radius
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`scripts/stale-story-references.test.ts` scans the whole tree and reads story statuses from the tasks repo's current `main`. When a story closes while trails still cites it, every open PR fails, whatever it changes.

On 2026-12-21, `port-dalli-protocol-layer-and-drop-memjs` was closed while `packages/dalli/lib/protocol/base.ts` and others cited it. 14 PR runs between 17:00 and 19:10 UTC failed on it, and for 11 it was the only failing job. trails#11680 repointed the receipts. PRs #10757, #10968 and #10979 fixed earlier cases.

`check:closing-story-refs` already covers a PR that closes a story itself.

## Acceptance criteria

- [ ] On a pull request, the check fails only for a stale citation that is absent from the merge base. It prints the others without failing.
- [ ] A PR that adds a citation of a landed story still fails.
- [ ] Moving a file, or shifting the lines around an old citation, does not count as adding one.
- [ ] On a push to `main` the whole tree is still checked and still fails.
- [ ] `staleExemptions` works as before in both modes.
