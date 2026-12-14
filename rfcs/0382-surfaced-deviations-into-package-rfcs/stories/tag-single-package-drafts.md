---
title: "Tag the untagged drafts whose paths name one package"
status: in-progress
updated: 2026-12-14
rfc: "0382-surfaced-deviations-into-package-rfcs"
cluster: migration
packages: []
deps: [tasks-cli-refuses-retired-buckets]
deps-rfc: []
est-loc: 400
priority: null
pr: tasks#429
claim: "2026-12-14T15:28:55Z"
assignee: "agent-prompts-name-package-rfcs"
blocked-by: null
closed-reason: null
---

## Context

295 drafts in 0141, 0142, 0154, 0158 and 0189 have no `packages:` and cite paths in exactly one package. 217 name their bucket's own package; 78 name another, and in a sample of 20 of those about five were wrong. The snapshot is in this RFC's `destinations.md`.

## Acceptance criteria

- [ ] The list is regenerated from the live database first; the snapshot is out of date by then.
- [ ] Each of the 78 is read, and tagged with the package whose code changes. One that is already fixed is closed with a reason.
- [ ] Each draft has its destination as the first entry in `packages:`, in one PR against the tasks repo.
- [ ] Any package a bucket README lacks is added to its `packages:` in the same PR, so `pnpm validate` passes.
- [ ] No DB-owned field is edited.
