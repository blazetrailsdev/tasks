---
title: "bootstrap-asks-npm-nothing-when-nothing-is-new"
status: in-progress
updated: 2026-12-17
rfc: "0378-release-experience"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 30
pr: trails#11539
claim: "2026-12-17T23:11:24Z"
assignee: "ringo-release-bump-waits-for-the-rc-on-npm"
blocked-by: null
closed-reason: null
---

**Repo:** trails (`scripts/release/bootstrap-packages.sh`).

## Context

v0.1.0-alpha0.14 (trails#11500, observed 2026-12-16) had no new packages. Pre-flight printed "Every public package has 0.1.0-alpha0.13 on npm." Even so, the operator had to approve npm three times in one run:

- Bootstrap ran `npm login` (a `/login/cli/…` link).
- "Checking Trusted Publishers (npm asks for 2FA)" asked for an `/auth/cli/…` approval.
- On the retry, the `--dry-run` Pre-flight asked for the same 2FA.

A dry run that blocks on a human is not a dry run. Over the three attempts the operator approved four times. Each attempt took about 10 minutes, and one approval expired while the operator was away.

## Acceptance criteria

- `bootstrap-packages.sh --dry-run` never runs an npm command that needs login or 2FA. It reports which packages _would_ need a Trusted Publisher check, and nothing more.
- When no package is new, and every package's Trusted Publisher is already known to be configured, Bootstrap makes no authenticated npm call at all.
- The script decides "already configured" without 2FA. It reads the result from a previous successful run, or from a source that needs no auth. This is the same state `release-script-grants-trusted-publisher-dist-tag-permission` writes.
- A test runs the script against a stubbed npm and shows zero auth prompts when nothing is new.
