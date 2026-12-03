---
title: "Cluster exec follow-ups: master removes rackup's pidfile, exec pins ENOENT, rbExecArgv drops script flags, test diagnostics"
status: done
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: cluster-mode
packages: ["rackup", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11037
claim: "2026-12-03T07:17:11Z"
assignee: "cluster-exec-pidfile-and-exec-errno-followups"
blocked-by: null
closed-reason: null
---

## Context

Post-merge review of trails#11031. `Node.run` (`packages/rackup/lib/handler/node.ts`)
`exec`s into `handler/node/cluster-master.js` when workers are configured, so the
`atExit(() => FileUtils.rmF(pid))` `Rackup::Server#writePid`
(`packages/rackup/lib/server.ts`) registered never runs, and `trails server`'s
`tmp/pids/server.pid` survives every cluster shutdown. `Kernel#exec`'s PATH
search (`packages/ruby-compat/lib/process-adapter.ts`, the `proc.execve` arm)
was reported to raise ENOENT where MRI keeps the EACCES. FALSIFIED: MRI raises
ENOENT too. `dln_find_exe_r` (`vendor/ruby/v3.3.11/dln_find.c:262-264`) skips a
candidate that fails `eaccess(X_OK)` without remembering it; with a mode-644
`noexec` as the only PATH match, ruby 3.3.11's `exec("noexec")` raises
`Errno::ENOENT`. The port already matches and must not be changed to EACCES.
`rbExecArgv` forwarded `-e` / `--eval` / `-p` / `--print` / `-pe` /
`--input-type` to the exec'd master, so a server booted from `node -e` re-ran
its eval script (an exec loop) and `--input-type` made Node refuse the file entry.
`packages/rackup/test/node-cluster.trails.test.ts` spins forever if the child dies.

## Acceptance criteria

- The `RACKUP_CLUSTER` payload carries rackup's pid path and the master removes it at exit; a regression test boots with a pid file and workers, SIGTERMs, and asserts the file is gone.
- `exec` of a bare name whose only PATH candidate is not executable raises `Errno::ENOENT`, as `ruby` does; pinned in `kernel-exec.trails.test.ts`.
- `rbExecArgv` drops the script-carrying flags (`-e`, `--eval`, `-p`, `--print`, `-pe`, `--input-type`, and their `=` forms) with their values; covered in `kernel-exec.trails.test.ts`.
- The cluster test stops waiting when the child exits and fails with its stderr.
