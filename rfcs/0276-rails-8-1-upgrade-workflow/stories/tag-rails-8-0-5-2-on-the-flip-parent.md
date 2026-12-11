---
title: "Tag the last commit on main whose source of truth is Rails v8.0.5.2"
status: done
updated: 2026-12-11
rfc: "0276-rails-8-1-upgrade-workflow"
cluster: flip
packages: [parity]
deps: [flip-the-rails-ref-to-v8-1-4-1]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: "2026-12-11T15:11:04Z"
assignee: "bump-ledger-lints-hold-cross-file-pairings"
blocked-by: null
closed-reason: null
---

## Context

RFC 0191 § 5 and `tag-the-last-rails-8-0-2-commit` (trails#10593). trails
squash-merges, so the flip has one parent.

## Acceptance criteria

- [ ] An annotated tag `rails-8.0.5.2` is on the flip commit's parent, its
      message carrying the parity summary at that commit.
- [ ] `vendor_bumps` in the stats DB records the tag after the next sync.
