---
title: "The Quickstart check compares the server banner with the README"
status: draft
updated: 2026-12-14
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`README.md` § "Quickstart" says CI "compares every output block with what the run prints (`scripts/quickstart/run.sh`)". The script does not compare the server banner in step 5 (the sixth `text` block, region `quickstart-server`): `start_server` writes `$WORK/server.log` and nothing reads it except on failure. The block therefore kept the old in-process Vite banner ("=> Vite dev server with HMR enabled") after trails#10406 moved `trails server` to rackup's Node handler, until trails#11413 corrected it by hand. The getting-started guide includes the same region.

The banner is printed by `packages/trailties/lib/commands/server.ts` (`printBootInformation`, mirroring `vendor/rails/v8.1.4.1/railties/lib/rails/commands/server/server_command.rb`) and by rackup's Node handler (`* Listening on ...`). It carries the trails version, which changes with every release, so `normalize` has to blank it. The Quickstart app has no `config/vite.json`, so the log also holds a "Check that your vite.json configuration file is available" notice; match line by line with `compare_prefix`, or account for it.

## Acceptance criteria

- `scripts/quickstart/run.sh` fails when a line of the README's server block is not in the server's log, with the version normalized.
- Every other Quickstart output block is either compared or excluded by the README's own wording.
- Restoring the old "Vite dev server with HMR enabled" line in the README makes the script fail.
