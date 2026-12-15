---
title: "ringo opens trailmap's bump PR with the release PR, pinned to the rc"
status: done
updated: 2026-12-15
rfc: "0378-release-experience"
cluster: rc-consumer
packages: [scripts]
deps: [trails-release-branch-publishes-rc-snapshots]
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: "2026-12-15T15:29:43Z"
assignee: "ringo-release-opens-trailmap-rc-bump"
blocked-by: null
closed-reason: null
---

**Repo:** ringo (btwebooks `webhook/releases.go`).

## Context

The consumer half of trailmap as release smoke test. trailmap's rule (CLAUDE.md): a bump is its own PR, versions only, plus a regenerated `tmp/openapi.json` checked by `scripts/openapi-schema-loss.mjs`.

## Acceptance criteria

- When the rc snapshot is published, ringo opens a draft trailmap PR on `bump/v<v>` setting every `@blazetrails/*` to it, with `pnpm install` and the OpenAPI regen. It prints `::release-consumer <url>`.
- A schema loss is reported as a release blocker (a trails generator fix) and is not committed.
- Ready-to-merge (`ringo-release-posts-operator-events`) waits for both the trails release PR's checks and the trailmap PR's checks.
- Red trailmap checks spawn an agent on the bump PR. Its prompt says framework bugs are fixed on the release branch in trails, never in trailmap.
- A re-push of the release branch re-pins the PR to the new rc. The superseded rc stays on npm (see Open question 2).
- If the release PR closes unmerged or the run fails, ringo closes the bump PR with a comment naming the run.
