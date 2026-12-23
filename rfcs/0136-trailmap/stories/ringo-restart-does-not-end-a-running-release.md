---
title: "A ringo restart does not end a running release"
status: draft
updated: 2026-12-23
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

**Repo:** ringo (btwebooks at 20cc555).

On 2026-12-22 at 19:05:49 UTC a deploy restarted ringo while the v0.1.0-alpha0.17 release was waiting on its release candidate. The run was lost, and a new one had to start from Checkout.

- `NewReleaseStore` (`webhook/releases.go:136`) marks every `running` run `error` at startup (`:155`) and tears down its pane, though the release script in that pane was still working.
- `watch` (`:691`) sets `run.Resume` only when it reads the script's exit sentinel (`:717`). A run ended by a restart, or by "release pane disappeared" (`:726`), never gets one, so `Resume` (`:248`) refuses it with `errNotResumable`, although its log records every step that succeeded.
- Such a run has no exit status, but ringo reports its zero value, so trailmap showed "runner stopped at Release candidate (exit 0)".
- The error text changed from "release pane disappeared…" to "btwhooks restarted…" for the same event.

## Acceptance criteria

- After a restart, a running release whose pane still exists is watched again and carries on. Its log and posted events are neither lost nor sent twice.
- If the pane is gone, the run's resume steps are read from its log (`releaseOutcome`), so a run whose release PR is open can be resumed.
- A run that ended without an exit status reports none, not 0.
- One restart leaves one error message, the one that names the restart.
- A test in `webhook/` restarts the store with a live pane and with a missing one.
