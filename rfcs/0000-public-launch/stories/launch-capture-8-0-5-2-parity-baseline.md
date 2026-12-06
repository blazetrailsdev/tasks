---
title: "Capture the per-package parity figures at v8.0.5.2 before the 8.1 flip"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: parity
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Bar item 1 says no package may fall below its `v8.0.5.2` figure, but the README snapshot (`README.md`, "Status and parity snapshot") is hand-maintained and stale: on 2026-12-03 actiontext measured 115 / 115 against the README's 23 / 116. The figures have to come from the parity outputs, at the last commit before the 8.1 `ref` bump.

## Acceptance criteria

- [ ] `pnpm parity:api`, `pnpm parity:api --public-only` and `pnpm parity:test` run on `main` at `v8.0.5.2`, and the per-package figures are recorded in a checked-in JSON file beside this RFC (`rfcs/0000-public-launch/baseline-8.0.5.2.json`) with the trails commit SHA.
- [ ] Merged before the 8.1 flip PR; `launch-rails-8-1-upgrade-landed` measures against this file.
