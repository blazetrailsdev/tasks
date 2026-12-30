---
rfc: "0332-parity"
title: "parity"
status: backlog
created: 2026-12-09
updated: 2026-12-09
owner: "@deanmarano"
packages:
  - "parity"
  - "scripts"
  - "ruby-compat"
  - "activerecord"
  - "activesupport"
  - "activemodel"
  - "arel"
  - "website"
  - "actionview"
  - "trailties"
clusters:
  - "packages"
  - "close"
  - "placement"
  - "enforcement"
  - "measurement"
  - "gate"
  - "api-compare"
  - "arm-parity-tooling"
  - "lint"
  - "arms"
  - "automation"
  - "stats"
  - "stack"
---

# RFC 0332 — parity

The standing backlog for `parity`: work worth doing that no RFC has taken up yet.

A backlog RFC never closes and never feeds the ready queue. Its stories are
spawned by hand, one at a time, with "Spawn worker" on trailmap's story page.
When a story here grows into a body of work, rehome it into an RFC of its own (`pnpm tasks rehome <id> --to <rfc>`).
