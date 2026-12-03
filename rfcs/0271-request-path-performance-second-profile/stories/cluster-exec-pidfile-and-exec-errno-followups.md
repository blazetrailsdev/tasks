---
title: "Cluster exec follow-ups: master removes rackup's pidfile, exec keeps EACCES, test diagnostics"
status: draft
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: cluster-mode
packages: ["rackup", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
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
raises ENOENT where MRI's `proc_exec_cmd` / `dln_find_exe_r`
(`vendor/ruby/v3.3.11/process.c`, `dln_find.c`) keep the EACCES.
`packages/rackup/test/node-cluster.trails.test.ts` spins forever if the child dies.

## Acceptance criteria

- The `RACKUP_CLUSTER` payload carries rackup's pid path and the master removes it at exit; a regression test boots with a pid file and workers, SIGTERMs, and asserts the file is gone.
- `exec` of a bare name whose only PATH candidate is not executable raises `Errno::EACCES`, as `ruby` does; covered in `kernel-exec.trails.test.ts`.
- The cluster test stops waiting when the child exits and fails with its stderr.
