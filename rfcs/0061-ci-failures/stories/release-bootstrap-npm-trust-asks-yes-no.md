---
title: "release:bootstrap's npm trust asks Y/n, so an unattended run stops"
status: done
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: trails#11355
claim: "2026-12-11T15:58:01Z"
assignee: "ar-shard2-oom-reconnect-recursion-burst"
blocked-by: null
closed-reason: null
---

## Context

`scripts/release/bootstrap-packages.sh:62` runs
`npm trust github "$name" --file release.yml --repo blazetrailsdev/trails --allow-publish`.
npm answers it with `Do you want to proceed? (y/N)`. The v0.1.0-alpha0.9 release run on ringo stopped there
and had to be answered by typing `y` in its tmux pane. ringo's release runner now sets
`npm_config_yes=true` around `pnpm release:bootstrap` (btwebooks `webhook/releases.go`), but the script
itself still prompts for anyone else who runs it, and the answer is always yes: the script has already
decided to add the Trusted Publisher.

Expected shape: `npm trust github ... --allow-publish --yes`. npm's 2FA and web login still prompt, which
is right; only the confirmation goes.

## Acceptance criteria

- `npm trust` in `bootstrap-packages.sh` passes `--yes`, so the script asks only for npm login and 2FA.
