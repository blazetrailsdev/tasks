---
title: "Agents run workspace tools with pnpm exec, never npx"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: local-tool-overhead
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11509
claim: "2026-12-16T18:20:25Z"
assignee: "agent-shells-resolve-repo-tool-versions"
blocked-by: null
---

## Context

In the 250-session sample (trailmap audit `dev-tooling-time`), agents called `npx` 2,571 times in 177 sessions. Every call ran a workspace tool: `prettier` (1,128), `tsc` (649), `eslint` (532), `vitest` (125), `tsx` (74) and `vite` (22). When `npx` cannot resolve a tool locally, for example because it runs outside the workspace, it silently downloads the latest version from the registry. One session got `npm warn exec The following package was not found and will be installed: prettier@3.10.2`, and the run then failed. `npx` is also slower: `npx tsc --version` takes 0.7s, against 0.28s for `pnpm exec tsc --version` and 0.1s for `node_modules/.bin/tsc`.

## Acceptance criteria

- [ ] The workflow list in root `CLAUDE.md` says to run a workspace tool with `pnpm exec <tool>` (or its `pnpm <script>`), never `npx`. If `claude-md-condense-always-loaded-sections` has landed, the rule is added within its word budget.
- [ ] Repo scripts, skills and docs that tell an agent to run `npx <tool>` are rewritten to `pnpm exec <tool>`. List what `git grep -n "npx "` finds outside `vendor/` and `node_modules/`, and leave any that must stay, with the reason in the PR body.
- [ ] An agent-facing guard rejects `npx` in a Bash call, or rewrites it, with a message naming `pnpm exec`. Either a Claude Code PreToolUse hook in the repo's `.claude/settings.json`, or the documented reason it is not used.

## Verification

In a re-run of the `dev-tooling-time` audit, `npx` calls drop by at least 90% from 2,571, with no registry fetch.
