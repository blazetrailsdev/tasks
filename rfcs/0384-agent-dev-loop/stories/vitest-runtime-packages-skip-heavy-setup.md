---
title: "Vitest: a runtime-package test does not load the ActiveRecord, nokogiri and mail setup"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: local-tool-overhead
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11509
claim: "2026-12-16T18:20:25Z"
assignee: "agent-shells-resolve-repo-tool-versions"
blocked-by: null
---

## Context

vitest was the largest single cost in the sample: 50.1h over 3,818 runs, median 26s. At `7ab5d2a92d`, `pnpm vitest run --project other packages/ruby-compat/test/include.test.ts` (215 tests, 0.2s of test time) reports a Duration of about 20s, of which transform is about 10s and setup 4.5s. The `other` project (`vitest.config.ts:936`) applies `otherSetupFiles` (`:753-762`) to every file: activesupport autorun, the arel engine, actionview compile-template, the nokogiri extension, the mail unicode tables and class-paths. It also has globalSetups that include the AR template DB (`:1028-1032`). A ruby-compat or activesupport test pays for all of them.

## Acceptance criteria

- [ ] Each setup file in `otherSetupFiles` and each `other` globalSetup lists which packages' tests need it (from grep and a run of those packages' tests without it).
- [ ] Packages whose tests need none of the heavy entries run in a project, or under per-file setup, that loads only what they need. Their tests pass unchanged.
- [ ] A one-file ruby-compat run takes under 5s of vitest Duration on an idle host. Put the before and after Duration lines in the PR body.
- [ ] CI's sharding and project registrations still cover every test file (`pnpm guards` green).
