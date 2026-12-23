---
title: "CI: a PR fails stale-story-references only for a citation it adds"
status: in-progress
updated: 2026-12-23
rfc: "0403-agent-dev-loop-round-2"
cluster: ci-blast-radius
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11737
claim: "2026-12-23T01:26:25Z"
assignee: "stale-story-references-judges-only-the-prs-citations"
blocked-by: null
---

## Context

`scripts/stale-story-references.test.ts` scans the whole tree and reads story statuses from the tasks repo's current `main`. When a story closes while trails still cites it, every open PR fails, whatever it changes.

On 2026-12-21, `port-dalli-protocol-layer-and-drop-memjs` was closed while `packages/dalli/lib/protocol/base.ts` and others cited it. 14 PR runs between 17:00 and 19:10 UTC failed on it, and for 11 it was the only failing job. trails#11680 repointed the receipts. PRs #10757, #10968 and #10979 fixed earlier cases.

`check:closing-story-refs` already covers a PR that closes a story itself.

The check runs in the `repo-checks` job, whose checkout sets no `fetch-depth`, so the clone holds one commit and no base to compare with. On a pull request the checked-out commit is GitHub's merge commit, so its first parent `HEAD^1` is the base. The `promise-counts` job already uses that with `fetch-depth: 2`.

This story and `tasks-close-reports-live-trails-citations` replace the RFC 0025 draft `stale-story-guard-gates-on-out-of-tree-tasks-checkout`, which describes the same failure.

## Acceptance criteria

- [ ] The base is explicit. `repo-checks` fetches two commits and, on `pull_request` only, passes `HEAD^1` to the test in an environment variable.
- [ ] A PR run that has no base, or cannot resolve it, fails with that reason. It never passes for lack of a base.
- [ ] Any other CI event (push to `main`, schedule) passes no base and checks the whole tree.
- [ ] A local run compares with the merge base of `origin/main`, and checks the whole tree if there is none.
- [ ] With a base, the check fails only for a stale citation that is absent from the base. It prints the others without failing.
- [ ] A PR that adds a citation of a landed story still fails.
- [ ] Moving a file, or shifting the lines around an old citation, does not count as adding one.
- [ ] A failure names the story, its status and its closed reason, as well as the citing `file:line`.
- [ ] `staleExemptions` works as before in both modes.
