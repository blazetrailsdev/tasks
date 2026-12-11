---
title: "playground-smoke-boot-steps-regressed-to-ten-minutes"
status: in-progress
updated: 2026-12-11
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 0
pr: trails#11340
claim: "2026-12-11T01:21:11Z"
assignee: "playground-smoke-boot-steps-regressed-to-ten-minutes"
blocked-by: null
closed-reason: null
---

## Context

`System Tests (chromium)` on main went from a 1.0 min weekly median (week of 2026-11-16) to 12.2 min (week of 2026-12-07). The system tests themselves (`pnpm vitest run --project system`) take ~1.4 min of that.

Research on run 48671672440 (main, 2026-12-10, job 149599317716, 12.2 min):

| Phase                                                                | Time                                          |
| -------------------------------------------------------------------- | --------------------------------------------- |
| setup (checkout, install, media binaries)                            | 1.3 min                                       |
| `pnpm vitest run --project system`                                   | 1.4 min                                       |
| `tsc --build` + `playwright install chromium` before the first smoke | 1.5 min                                       |
| `playground:smoke` (chromium)                                        | 3.9 min, 131 checks                           |
| `REGEXP_MODIFIERS=off playground:smoke`                              | 4.0 min, 146 lines, **the same checks again** |

The second run (ci.yml:1368, added 2026-12-09) re-runs the whole smoke script with regexp modifier groups rejected, to imitate Safari before 26 (`packages/website/playground/scripts/smoke.mjs:38-66`). What that guards is that the bundle parses and boots without modifier groups. That is decided at boot, not by the ~130 behavioural checks after it.

The smoke grew one check at a time across #11198, #11227, #11240, #11255, #11262, #11268, #11283, #11294 and #11308. Its slowest checks (seconds, run 1 / run 2):

- 18.4 / 18.7: "a type error in a view is a warning on the view's own line, and the app keeps running"
- 15.4 / 15.1: "a type error is a warning in the editor, and the app keeps running"
- 14.8 / 14.7: "a fork of a new app keeps its edit and its rows"
- 12.0 / 12.1: "a turboStreamFrom page appended a note created in a second tab, over Action Cable"
- 11.3 / 16.1: "Reset files brings back the starter's original sources"
- 10.7 / 10.7: "an extensionless app import reloads after its file is edited"
- 10.5 / 10.7: "a syntax error in a view names its line in the editor and on the error page"
- 9.9 / 10.0: "a code-only fork keeps the edit and holds a new app's seed rows, ids included"
- 9.8 / 10.4: "old localStorage files and an old sql.js database move into the image once"
- 8.0 / 7.6: "after generate scaffold the preview opens the route it added"

Check durations are the gap between consecutive `console.log` lines; each check logs when it finishes.

## Acceptance criteria

- The `REGEXP_MODIFIERS=off` run stops after boot plus the few checks that load code paths a modifier group could reach (first page render, console, editor). It does not repeat the full script. Alternatively it runs only on main/schedule. The PR says which, and why.
- The two type-error checks share one page state, not two restarts, if they test the same mechanism. List any check that duplicates another's coverage with its time, and drop or merge it.
- The ten checks above are each reviewed. One that waits on a fixed timeout rather than a condition is converted. One that restarts the app where a reload would do is changed.
- Combined smoke time is at most 5 min median on main (from ~8 min), measured over a week of main pushes. The PR body has a before/after per-check table.
