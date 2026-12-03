---
title: "The twelve-dollar CPU and allocation passes and their analysis scripts are checked in"
status: in-progress
updated: 2026-12-03
rfc: "0271-request-path-performance-second-profile"
cluster: harness
packages: [examples]
deps: []
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11041
claim: "2026-12-03T08:13:30Z"
assignee: "twelve-dollar-profile-passes-and-analysis-are-checked-in"
blocked-by: null
closed-reason: null
---

## Context

`examples/twelve-dollar-server/bench/run.sh` runs the slim harness's plain
pass. The CPU pass, the allocation pass and the scripts that turn a
`.cpuprofile` or `.heapprofile` into ranked tables exist only in session
scratch, and were rewritten for the 2026-11-16 and 2026-12-02 runs.

The 2026-12-02 run used:

- a rig script taking a name, an app (`trails`, an older trails checkout,
  `rails`, or cluster mode with N workers), a hook (`none`, `prof`, `cpu`,
  `alloc`), a user count and a duration;
- an allocation hook that starts and stops `HeapProfiler` sampling on
  `SIGUSR2` / `SIGWINCH`, so the sample covers exactly the measured k6 run;
- a CPU analyzer: self time by function and by package, inclusive time, time
  under a named function, callers of a named function, and one package's time
  attributed to the nearest caller outside it;
- a heap analyzer: bytes per request by function and package, inclusive bytes,
  and callers of a named allocation site.

## Acceptance criteria

- [ ] `bench/run.sh` (or a sibling script) runs the CPU and allocation passes
      as well as the plain pass, and can run the Rails submission with
      `LimitNOFILE=65536`.
- [ ] The analyzers live in `examples/twelve-dollar-server/bench/` and pick
      the server's profile out of the two `--cpu-prof` writes.
- [ ] One command writes a markdown report with the results table, CPU by
      package, top self-time functions, and bytes per request by function.
- [ ] The README's bench section names the rig shape and the commands.
- [ ] No cloud account id, address or key path is committed.

## Notes

A trailmap background job that launches the rig and posts the report as an
audit is a Non-goal of this RFC; this story is what it would call.
