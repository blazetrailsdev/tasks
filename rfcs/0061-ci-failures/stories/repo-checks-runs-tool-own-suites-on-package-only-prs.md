---
title: "Repo Checks runs only its tree-reading suites on a package-only PR"
status: in-progress
updated: 2026-12-13
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11391
claim: "2026-12-13T03:00:37Z"
assignee: "repo-checks-runs-tool-own-suites-on-package-only-prs"
blocked-by: null
closed-reason: null
---

## Context

Follow-up from trails#11281 (ci: start only the lanes a pull request reaches), which replayed 98 merged PRs through the `changes` gates. This is CI cost work, not a failure; it is filed here because no CI-cost RFC is active (0028 and 0157 are closed). Rehome it if one opens.

The Repo Checks job (`.github/workflows/ci.yml`, job `repo-checks`) started on 96 of the 98 PRs at a median of about 348s each. Its gate is `unit_tests_affected == 'true'`, which every `packages/**` change sets. On a full run it installs, restores or builds every `dist/`, then runs one `pnpm vitest run` over about 40 tooling suites (`scripts/guides-typecheck`, `scripts/tasks`, `packages/parity`, `scripts/papers`, `eslint/`, the `scripts/*.test.ts` guards, `vendor/*.test.ts`) plus the website's `api-frameworks.test.ts`. Only the `thor_only` / `actioncable_only` / `website_only` arm runs a short list: the suites that read the whole tree (`stale-story-references`, `closing-story-references`, parity's `unported-*`, `lint-call-mismatches`, `baseline-json`).

Most of the long list tests a tool's own code (`scripts/tasks`, `scripts/papers`, `scripts/rails-find`, `eslint/` rule tests, `vendor/fetch.test.ts`) and cannot change its answer on a PR that touches only `packages/<pkg>/{lib,test}`. The short list is the set that can.

## Acceptance criteria

- Classify each suite in the long `vitest run` as "reads the package tree" or "tests its own tool", by what it reads, and record the split in the Gate reference in `scripts/ci-suite-coverage.test.ts`.
- On a pull request whose diff touches no tooling path (`scripts/`, `eslint/`, `vendor/`, `packages/parity/`, root config, `.github/`), run only the tree-reading suites and skip `pnpm build` where none of them needs `dist/`. Push, schedule and dispatch runs keep the full list.
- A guard test fails when a suite is added to the job without being classified.
- Report the job's median duration on package-only PRs before and after.
