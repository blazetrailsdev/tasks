---
title: "Route this RFC's trailmap stories, close 0136's superseded story, promote trailmap stories"
status: blocked
updated: 2026-12-18
rfc: "0000-ringo-tasks-via-trailmap"
cluster: ringo-cutover
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Operator-worked: lands in deanmarano/btwebooks, which has no GitHub remote and lands by commit to main plus dokku deploy. Unblock only to work it in an operator session."
closed-reason: null
---

## Context

These are the manual steps that make the RFC workable after it merges and gets
its number. Without them the loop sends this RFC's stories to trails (no
`STORY_REPOS` entry), and 0136's `land-the-ringo-read-model-deletion` stays
`blocked` with a reason that no longer applies.

## Acceptance criteria

- [ ] `dokku config:set btwhooks STORY_REPOS=<existing>,<this RFC's number>=blazetrailsdev/trailmap`,
      keeping the existing `0136-trailmap` entry.
- [ ] `tasks close land-the-ringo-read-model-deletion --reason "superseded by <this RFC>/ringo-reads-via-trailmap"`.
- [ ] The four `trailmap-` stories with no unmet deps are promoted with
      `tasks status-set <id> ready`, not the RFC page's "ready drafts" (which
      would skip the btwebooks `blocked` guard only by luck).
