---
title: "package-backlogs reports a backlog RFC whose package was renamed or removed"
status: draft
updated: 2026-12-27
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11958 renamed `packages/rails-email-validator` to `packages/email-validator`. The tasks repo's
`scripts/package-backlogs.mjs` keys a package's backlog RFC on its directory name (`existingBacklogs`), and
`createMissingBacklogs` only creates the missing ones. So its next run creates `<number>-email-validator`, and
`rfcs/0406-rails-email-validator/README.md` stays `status: backlog` for a package that no longer exists. It has no
stories today. Any later rename or removal of a package leaves an orphan the same way.

## Acceptance criteria

- `package-backlogs.mjs` reports each `status: backlog` RFC whose `<number>-<package>` directory names no package under
  `<trails>/packages`, with a test. It does not close one by itself, since its stories may need `tasks rehome` first.
- `0406-rails-email-validator` is no longer an open backlog, and `email-validator` has exactly one.
