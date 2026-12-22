---
title: "Weekly upstream drift report: newer Ruby tags and npm majors"
status: in-progress
updated: 2026-12-22
rfc: "0284-npm-dependency-upgrades"
cluster: automation
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11719
claim: "2026-12-22T18:04:40Z"
assignee: "coupled-npm-pins-follow-their-vendored-ref"
blocked-by: null
closed-reason: null
---

## Context

RFC 0284 § "Automation". Nothing lists which of `vendor/sources.ts`' 88 sources have a newer tag, and
Dependabot ignores npm majors. A trial on 2026-12-21 ran `git ls-remote --tags --refs` over all 88 in
9 seconds and found 42 with a newer tag. Tag shapes to handle: `v3_3_11` (ruby), `2.9.0` with no `v`
(mail), a commit pin (surfguard). `.github/workflows/compat-fuzz.yml` already opens an issue from a
schedule.

## Acceptance criteria

- [ ] A command lists each source with a newer release tag than its `ref`, as patch, minor or major, leaving out prereleases
- [ ] A newer tag is marked held, with its reason, when the pin follows Rails' `Gemfile.lock`, Campfire's lock or the MRI version; the reason is read from the lock where there is one
- [ ] The same report lists npm majors from `pnpm outdated -r`, and the coupled pins under what they follow
- [ ] A weekly workflow replaces the body of one standing issue, "Upstream drift"; the job with `issues: write` runs no repository code
- [ ] A source that cannot be reached is listed as unreachable, and does not hide the others
