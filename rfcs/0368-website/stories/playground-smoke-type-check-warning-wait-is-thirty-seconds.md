---
title: "The playground smoke gives one type-check wait 30s where the others get 60s"
status: draft
updated: 2026-12-24
rfc: "0368-website"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 10
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/website/playground/scripts/smoke.mjs:653` waits for `#problems button.warning` with `Line 4` using Playwright's default 30s timeout. The warning appears only after the editor's type check of the edited model finishes. The other waits on a type check in this smoke allow 60s: `typeChecked` (`#problems[aria-busy=false]`) and the `#problems` hidden wait a few lines below 653.

While working on trails#11807, a full local run timed out there on a machine at a load average of about 47 to 75. The browser smokes in CI passed on the same commit. Load is the likely cause but is not proven: no trace was captured.

## Acceptance criteria

- [ ] Reproduce the timeout under load with `FAILURE_DIR` set, and state from the trace whether the type check was slow or its result was lost.
- [ ] If it was slow, the wait at line 653 has the same bound as the smoke's other type-check waits. If the result was lost, the playground is fixed.
