---
title: "lint-rewritten-files reports an ESLint crash as lint errors"
status: done
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11536
claim: "2026-12-17T19:58:32Z"
assignee: "lint-rewritten-files-reports-eslint-crash-as-lint-errors"
blocked-by: null
closed-reason: null
---

## Context

`scripts/lint-rewritten-files.sh:60` runs `"$eslint" "${existing[@]}"` over every file a rebase or merge rewrote, in one process. Lines 65-67 then print "LINT ERRORS IN FILES AUTO-MERGED BY THIS REBASE/MERGE" for any non-zero exit.

Rebasing trails#11517 (about 200 rewritten TS files) onto `c66a7e2223`, the eslint process aborted: the output was a native node stack trace and `line 63: 2186862 Aborted (core dumped) "$eslint" "${existing[@]}"`. The hook then printed the lint-errors banner, though eslint had reported no finding. Linting the same files in batches of 70 with `NODE_OPTIONS=--max-old-space-size=12288` completed. The likely cause is the default V8 heap limit, not confirmed: only the end of the trace was captured.

ESLint exits 1 for lint errors and 2 for a fatal error; a process killed by a signal exits above 128.

## Acceptance criteria

- The hook prints the lint-errors banner only when eslint exits 1. Any other non-zero exit prints that the lint did not complete, with the exit status, and that the files are unchecked.
- A rewrite of about 200 TS files lints to completion, by batching the file list or by raising the heap limit. The PR states which, with the measurement.
- The hook still exits 0, so it never blocks a rebase.
- A test runs the script with a stub eslint for exit 0, 1 and a crash status, and asserts the message for each.
