---
title: "Dependabot opens one weekly npm PR of minor and patch bumps"
status: in-progress
updated: 2026-12-23
rfc: "0284-npm-dependency-upgrades"
cluster: automation
packages: [scripts]
deps: [deps-finish-command-for-a-dependabot-pr]
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11737
claim: "2026-12-23T01:26:25Z"
assignee: "stale-story-references-judges-only-the-prs-citations"
blocked-by: null
closed-reason: null
---

## Context

RFC 0284 § "Automation" (decided 2026-12-21). `.github/dependabot.yml`'s npm entry has
`open-pull-requests-limit: 0` and one `security-updates` group, so nothing proposes an ordinary
bump. It ignores only the three `typescript` entries.

## Acceptance criteria

- [ ] The npm entry opens one weekly grouped PR of minor and patch updates (`applies-to: version-updates`, `versioning-strategy: increase`, `rebase-strategy: disabled`, limit 1), on a different day from github-actions
- [ ] Majors are ignored for version updates; `prettier` and every coupled or held package in the RFC's table is ignored at every update type
- [ ] Each ignore entry has a comment naming the story, RFC or vendored ref that holds it, and a test fails on an entry without one
- [ ] It is checked, and stated in the PR, whether each `ignore` form also suppresses security updates; one that does is changed so security PRs still open
- [ ] The existing `npm-security` group is kept
