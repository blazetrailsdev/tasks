---
title: "tasks rehome updates text that cites a moved story by its old RFC"
status: done
updated: 2026-12-22
rfc: "0091-tasks-backlog-integrity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 180
priority: null
pr: tasks#457
claim: "2026-12-22T23:35:27Z"
assignee: "cli-json-output-truncated-at-64kib-when-piped"
blocked-by: null
closed-reason: null
---

## Context

`tasks rehome` (`src/rehome.ts`) moves the file and rewrites its `rfc:` line. Text elsewhere that cites the story by its old RFC stays stale and nothing reports it. RFC 0382 moved 484 drafts on 2026-12-14, and tasks#430 then fixed about 25 citations in nine RFCs by hand. `triage-ruby-compat-remaining-drafts` still has 124 drafts to move.

Four shapes turned up:

- `<rfc>/stories/<id>` and `<rfc>/<id>` paths
- `` `<id>` (RFC 0154) `` and `` `<id>`, RFC 0142 ``
- `` 0142 `<id>` `` and `` 0142 story `<id>` ``
- `` `<id>` (`0154-ruby-compat-surfaced-deviations`) ``

Another one is outside the tasks repo: trails `packages/ruby-compat/README.md:93` cites `ruby-compat-rule-1-call-site-gate` as RFC 0154, and it is now in 0348.

## Acceptance criteria

- [ ] `tasks rehome` rewrites these shapes in the tasks repo's markdown bodies for the ids it moves, in the same commit.
- [ ] Frontmatter is never touched: `closed-reason:` and `blocked-by:` are database-owned.
- [ ] A shape it cannot rewrite safely is printed as `file:line` for the operator.
- [ ] Tests cover each shape, and a citation of a story that is not moving stays as it is.
