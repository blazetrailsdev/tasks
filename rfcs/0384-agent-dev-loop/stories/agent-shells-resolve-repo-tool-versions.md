---
title: "Every agent shell resolves the repo pinned node and pnpm"
status: in-progress
updated: 2026-12-16
rfc: "0384-agent-dev-loop"
cluster: local-tool-overhead
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11509
claim: "2026-12-16T18:20:25Z"
assignee: "agent-shells-resolve-repo-tool-versions"
blocked-by: null
---

## Context

The repo pins `nodejs 26.13.0` and `pnpm 12.3.4` in `.tool-versions`, resolved by asdf shims according to the cwd. Outside the worktree the shims fall back to `~/.tool-versions` (`nodejs 26.15.0`, `pnpm 10.27.0`), so a command run from the session scratchpad or `/tmp` silently uses different versions. In the 250-session sample, transcripts show `node: command not found` (10 times), `pnpm: command not found` (4), `env: 'node': No such file` (2), and asdf "No version is set" errors. In 10 sessions agents worked around this by putting `~/.asdf/installs/nodejs/26.13.0/bin` or `.../ruby/3.3.11` on `PATH` by hand (77 uses), which breaks silently on the next node bump. The tasks repo runs `corepack pnpm@10` because its pnpm differs.

## Acceptance criteria

- [ ] The contexts that lose node or pnpm are identified from the transcripts: sandboxed commands, `env -i` or a reset `PATH`, cwd outside the worktree, or a hook subprocess. Each is listed in the PR body with one example.
- [ ] Each context gets the repo's pinned versions without a hard-coded install path, for example `start-worktree.sh` exporting the asdf shim dir and `ASDF_NODEJS_VERSION` / `ASDF_PNPM_VERSION` from `.tool-versions` into the session environment, or a fix in the spawner.
- [ ] `CLAUDE.md` or the relevant skill says not to put an `~/.asdf/installs/...` path on `PATH`.
- [ ] From the session scratchpad, `node --version` and `pnpm --version` in a worktree session print the `.tool-versions` pins.

## Notes

If the fix belongs in the agent spawner (btwhooks) and not in a trails or tasks file, file it there and close this story by pointing to it.
