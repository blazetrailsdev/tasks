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
blocked-by: "Operator-only: a dokku config:set on btwhooks and a handful of tasks commands, run by hand after this RFC is numbered. Not loop work."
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
- [ ] All five `trailmap-` stories are promoted, each with
      `tasks status-set <id> ready` and not the RFC page's "ready drafts".
      Their `deps` already gate dispatch, so nobody has to promote them later
      as deps land.
