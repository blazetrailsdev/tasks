---
title: "trailmap: the bump rule says when tmp/openapi.json is regenerated and what blocks it"
status: in-progress
updated: 2026-12-03
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trailmap#239
claim: "2026-12-03T21:41:35Z"
assignee: "audit-raw-500s-on-a-missing-file"
blocked-by: null
closed-reason: null
---

## Problem

`CLAUDE.md` and `README.md` say a `@blazetrails/*` bump changes `package.json`
and the lockfile "and nothing else". Since #228, CI's `typecheck` job runs
`trails-tsc-views openapi --check`, so whenever the new alpha's generator
writes a different document the bump cannot go green without regenerating
`tmp/openapi.json` in the same PR. trailmap#231 hit this: the alpha0.6 bump
carried a 2,687-line change to `tmp/openapi.json`, and the reviewer had to
decide on the spot that it was acceptable.

## Expected

The bump rule names the exception and how to do it safely:

- Regenerate with `TASKS_DATABASE=<scratch> pnpm exec trails-tsc-views openapi`
  and commit `tmp/openapi.json` in the bump PR.
- Before committing, compare against `main`'s document and confirm no body
  lost its schema. A poorer document is a generator regression to fix in
  trails, never something to commit (alpha0.5 dropped 30 schemas this way).

## Acceptance criteria

- `CLAUDE.md` ("Bumping is its own PR") and the README's matching section
  state that `tmp/openapi.json` is regenerated in a bump when the check fails,
  and that a document that loses schemas blocks the bump.
- Optional: a script under `scripts/` that reports bodies whose schema went
  from present to missing between two documents, so the comparison is one
  command.
