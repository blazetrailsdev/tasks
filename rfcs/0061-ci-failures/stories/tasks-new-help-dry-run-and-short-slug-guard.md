---
title: "tasks-new-help-dry-run-and-short-slug-guard"
status: done
updated: 2026-12-07
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: tasks#409
claim: "2026-12-07T15:24:41Z"
assignee: "ar-non-isolated-cases-remove-rerun"
blocked-by: null
closed-reason: null
---

## Context

Agents keep trying to create a story with the slug `x` (for example `pnpm tasks new 0061-ci-failures x --body-file /dev/null`), often as a probe of the CLI. `tasks new` has no dry run: it writes the story file, commits it, and ingests a row into the shared `.git/tasks.db` every agent reads. A probe therefore creates a real, shared story. The CLI lives in the tasks repo (`src/cli.ts`, entered through `bin/tasks`); trails' `pnpm tasks` is the shim `scripts/tasks/tasks.sh`.

## Acceptance criteria

- [ ] `tasks new --help` (and `tasks new` with missing arguments) prints usage: `<rfc> <slug> --body-file <path>`, the required `## Context` / `## Acceptance criteria` body, and a warning that the command commits and ingests into the shared DB.
- [ ] `tasks new` refuses a slug shorter than 5 characters, prints that help, writes nothing and exits non-zero.
- [ ] `tasks new --dry-run` validates the RFC, the slug and the body, prints the file it would write and the row it would ingest, and commits or ingests nothing.
- [ ] Tests in the tasks repo cover the short-slug refusal and `--dry-run` writing nothing.
