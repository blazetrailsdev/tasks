---
title: "Opt-in generated exclusion baseline for burndown, sharded and merge-safe"
status: draft
updated: 2026-12-18
rfc: "0000-rails-app-migration-parity"
cluster: app-tooling
packages: [app-parity]
deps: [app-migration-level-taxonomy-and-report, app-migration-per-level-ratchet]
deps-rfc: []
est-loc: 450
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

An app starting a port has thousands of missing items. Some teams want to start
from "everything excluded" and burn the list down, the way trails burns down
its own `call-mismatches-exclude` baselines. A generated list kept in
`parity.config.ts`, or in one sorted JSON array, conflicts whenever two branches
each remove neighbouring entries (JSON commas make adjacent deletions collide).
Hand-resolving such a conflict by taking one side silently brings back
entries the other side removed: trails hit exactly this with its
`call-mismatches-exclude` shards (PR trails#6406).

## Acceptance criteria

- [ ] **Opt-in, never required.** Nothing in this story runs unless the app
      asks for it; an app with only hand-written exclusions in
      `parity.config.ts` behaves exactly as before.
- [ ] `trails-parity exclusions seed [--level <name>]` writes every currently
      missing item as an exclusion with the generated reason
      `baseline <date>`. Generated entries are counted and shown apart from
      hand-written ones in the report. With the ratchet on, `seed` records the seeded
      count as the level's recorded exclusion count.
- [ ] The baseline lives outside `parity.config.ts`, in files the config
      names (`exclusionsDir`, default `parity/exclusions/`), sharded one file
      per level per Rails source file, one entry per line with no separators
      (`<item-key>\t<reason>`), sorted. Two branches porting different files
      never touch the same shard.
- [ ] `trails-parity exclusions prune` removes every entry whose item is now
      present. With the ratchet enabled, `--write-floors` prunes as it goes,
      so porting an item and committing removes its line in the same commit.
- [ ] `trails-parity exclusions merge-driver` is a git merge driver with
      set semantics (an entry survives only if neither side removed it; an
      entry added on one side is kept). `trails-parity exclusions
install-merge-driver` writes the `.gitattributes` line and the
      `git config merge.trails-parity-exclusions.driver` entry; the user runs
      it once, it is never installed implicitly.
- [ ] Without the driver, the documented resolution for any conflict in a
      shard is `trails-parity exclusions prune --resolve <file>`, which
      recomputes the shard from the current tree instead of picking a side.
- [ ] Tests: two simulated branches each porting a different item from the
      same shard merge cleanly with the driver, and the result contains
      neither item; a seeded writebook baseline pruned after one more item is
      ported loses exactly that line.
