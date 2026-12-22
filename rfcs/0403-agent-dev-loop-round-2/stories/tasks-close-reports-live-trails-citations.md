---
title: "tasks close and done list the trails citations that name the story"
status: done
updated: 2026-12-22
rfc: "0403-agent-dev-loop-round-2"
cluster: ci-blast-radius
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: tasks#454
claim: "2026-12-22T18:04:40Z"
assignee: "coupled-npm-pins-follow-their-vendored-ref"
blocked-by: null
---

## Context

Closing a story that trails still cites reds trails' `main` through `stale-story-references`, with no commit to blame. A merged PR is covered by `check:closing-story-refs`. A story closed by hand is not: `port-dalli-protocol-layer-and-drop-memjs` was closed by an operator ruling and failed 14 PR runs. The change is in the tasks repo (`src/cli.ts`, the `close` case).

This is the first option listed in the RFC 0025 draft `stale-story-guard-gates-on-out-of-tree-tasks-checkout`. That story also asks that the failure name the story transition, which `stale-story-references-judges-only-the-prs-citations` now covers, so nothing is left of it.

## Acceptance criteria

- [ ] `stale-story-guard-gates-on-out-of-tree-tasks-checkout` is closed as superseded by this story and `stale-story-references-judges-only-the-prs-citations`.
- [ ] `tasks close` and `tasks done` search trails' `origin/main` for the story id. They list each `file:line` and say that trails `main` will fail until the citations are repointed.
- [ ] The command still completes and keeps its exit status, because the trailmap close button and `post-merge-findings` call it. The list goes to stderr.
- [ ] With no trails checkout, the command says it could not search, and completes.
- [ ] The search adds less than 1s.
