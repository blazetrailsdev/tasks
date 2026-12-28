---
title: "Loop settings: a poll during a write puts the old settings back, and a revisit can too"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#307 fixed three races on the Loop box's model selects. The loop's own settings, in the same box, still have them. All references are `app/assets/javascripts/dashboard.js` at the merge of #307; this was found by reading, not reproduced.

- **A poll landing during a write draws the old settings.** `loopWrittenAt` (:1457) moves only when the POST answers (`loopWritten`, :1483), so a `spawn-loop` read answered while the write is out passes `started >= loopWrittenAt` (:1504) and `renderSpawnLoop` puts the old caps, bundle switch and Play/Pause back. It also re-enables `slToggle`.
- **A revisit can draw the old settings.** `poll` keeps each answer in `memory.answers`, but `loopWritten` does not store the state a write answered with. Coming back within 15 s of the last poll re-runs the script with `loopWrittenAt = 0` and draws the kept, older answer.
- **The re-read after a refusal can be lost.** The panel's `change` handler (:1486-1502) calls `polls["spawn-loop"]()`, which returns at once if a read is already out. That read may be older than the refusal.

`poll` already takes a `superseded(started)` argument (:737), and `saveModel` shows how to use it with a write-pending flag, a kept answer deleted when the write starts, and `"reread"`.

## Acceptance criteria

- [ ] A `spawn-loop` read that overlaps a write to `spawnloop/config` or `spawnloop/skip` is neither drawn nor kept.
- [ ] A write's answer replaces the kept one, so a Turbo revisit draws it.
- [ ] A write with no usable answer is followed by a re-read, even when a read was already out.
- [ ] `test/assets/dashboard-revisit.test.ts` covers each ordering with held-back responses, as its "a write and a poll overlapping" block does for the model selects, and each case fails without the fix.
- [ ] The model selects and the loop settings share the mechanism rather than carrying two copies.
