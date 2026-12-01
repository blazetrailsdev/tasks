---
title: "Spike: buildViews' TS 5.9 program binds view types against un-virtualized models"
status: draft
updated: 2026-11-30
rfc: "0000-trails-tsc-one-cli"
cluster: follow-ups
packages: [trails-tsc]
deps: [extract-tsc-core-package]
deps-rfc: []
est-loc: 100
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

`build-views.ts:145-152` builds a TS 5.9 program over the shims, controllers,
mailers and helpers, and reads checker types in `bindCheckedTypes`. Models are
loaded transitively without the AR virtualizer, so a view ivar's bound type
may be missing its schema attributes.

## Acceptance criteria

- [ ] On electron-writebook, diff the shim output with and without AR
      virtualization in that program, and record the result.
- [ ] If they differ, run the AR `TscPlugin` in the views program through
      tsc-core, only when activerecord-cli is installed, and file the
      implementation as a follow-up.
