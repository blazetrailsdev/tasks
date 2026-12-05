---
title: "Restore canonical Comment/Tag/Post/Author seats leaked across non-isolated AR cases"
status: in-progress
updated: 2026-12-05
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11165
claim: "2026-12-05T19:09:25Z"
assignee: "actionmailbox-postmark-ingress-secret-key-base-flake"
blocked-by: null
closed-reason: null
---

## Context

In the main run 47503486886 (job 145626092331, MariaDB shard 2, `AR_SPLIT=cases`, non-isolated forks),
`packages/activerecord/test/cases/canonical-model-seats.trails.test.ts:29`
("seats every canonical model's constant under its qualified name") failed with
`expected [ 'Comment', 'Tag', 'Post', 'Author' ] to deeply equal []`. The isolated
re-run passed, so an earlier test file in the same fork leaves `TopLevel.Comment` /
`Tag` / `Post` / `Author` seated with a class other than the canonical model
(`packages/activerecord/test/models/`), and doesn't restore them. The isolated re-run
(`scripts/ci/ar-non-isolated-cases.sh`) hid it this time.

## Acceptance criteria

- Find the test(s) that seat Comment/Tag/Post/Author (`constSet(TopLevel, ...)` or a
  `TopLevel.X =` write) without restoring the canonical class, and make them restore it.
- `canonical-model-seats.trails.test.ts` passes on the first, non-isolated attempt in the
  cases split. No skip and no rerun-list entry.
