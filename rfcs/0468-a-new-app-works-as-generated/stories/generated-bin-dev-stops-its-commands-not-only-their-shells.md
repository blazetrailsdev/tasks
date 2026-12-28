---
title: "generated-bin-dev-stops-its-commands-not-only-their-shells"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:17:03Z"
assignee: "generated-bin-dev-stops-its-commands-not-only-their-shells"
blocked-by: null
closed-reason: null
---

## Context

The generated `bin/dev` (`packages/trailties/lib/generators/trails/app/templates/bin/dev.tt`) starts each `Procfile.dev` line with `spawn(command, { shell: true })` and stops them with `child.kill("SIGTERM")`. The kill reaches `/bin/sh` only: sh forks the command, so `node bin/trails server` and `pnpm exec vite` are re-parented to PID 1 and keep running, with their ports bound. Their inherited pipes also keep `bin/dev` itself alive.

Seen while boot-testing a generated app for trails-new-app-runs-on-trails-server-alone: when one line exits, or `bin/dev` alone receives SIGINT or SIGTERM, the others survive. Ctrl-C in a terminal works only because the terminal signals the whole process group.

packages/trailties/CLAUDE.md, "A Gemfile is a package.json", says `bin/dev` "stops them all when one exits or on SIGINT / SIGTERM", as foreman does.

`scripts/generated-app-smoke.sh` signals `bin/dev`'s process group to work around this.

## Acceptance criteria

- When one `Procfile.dev` process exits, or `bin/dev` alone receives SIGINT or SIGTERM, every process it started stops and `bin/dev` exits.
- A test runs the generated `bin/dev` over a Procfile with two long-running commands, signals only its pid, and asserts neither command survives.
- `scripts/generated-app-smoke.sh` signals `bin/dev`'s pid, not its group.
