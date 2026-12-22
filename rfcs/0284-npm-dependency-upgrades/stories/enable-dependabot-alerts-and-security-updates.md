---
title: "Turn on Dependabot alerts and security updates"
status: ready
updated: 2026-12-22
rfc: "0284-npm-dependency-upgrades"
cluster: automation
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC 0284 § "Automation". On 2026-12-21 `GET /repos/blazetrailsdev/trails/dependabot/alerts` answered
403 "Dependabot alerts are disabled for this repository", and the repository's
`security_and_analysis.dependabot_security_updates.status` was `disabled`. The `npm-security` group in
`.github/dependabot.yml` therefore cannot open a PR. The operator chose to enable both (2026-12-21);
only the operator changes repository settings.

GitHub's 2026-10-20 changelog says the dependency graph does not read a `pnpm-lock.yaml` written as
two YAML documents, which pnpm 12 does for some projects. Ours was one document on 2026-12-21.

## Acceptance criteria

- [ ] The operator has turned on Dependabot alerts and Dependabot security updates (Settings, Advanced Security)
- [ ] The alerts API answers 200, and the dependency graph lists the packages in `pnpm-lock.yaml`
- [ ] Every alert open on the first day is triaged: a security PR, or a story with the reason it waits
- [ ] A check fails if `pnpm-lock.yaml` becomes two documents while GitHub still cannot read that
