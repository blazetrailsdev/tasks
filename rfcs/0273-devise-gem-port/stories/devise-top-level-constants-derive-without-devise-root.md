---
title: "DeviseController and DeviseHelper derive top-level constant names"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11287
claim: "2026-12-09T04:08:02Z"
assignee: "devise-model-module-initialize-bodies"
blocked-by: null
closed-reason: null
---

## Context

trails#11253 set devise's constant layout to
`devise: { root: "Devise", collapse: ["devise", "generators/devise"], siblings: true }`
(`packages/parity/lib/api-compare/constant-table.ts`). Two devise classes are
top-level in Ruby, not under `Devise::`:

- `DeviseController` (`vendor/devise/v5.0.4/app/controllers/devise_controller.rb:4`)
  ports to `packages/devise/lib/devise-controller.ts`.
- `DeviseHelper` (`vendor/devise/v5.0.4/app/helpers/devise_helper.rb:4`) ports
  to `packages/devise/lib/devise-helper.ts`.

The layout derives both as `Devise::DeviseController` / `Devise::DeviseHelper`,
which is wrong. This was found by reading the layout and has not been run.

## Acceptance criteria

- Run the derivation (`derivedConstantPath`) for both files. If it gives
  `Devise::`, make the layout derive the Ruby top-level names `DeviseController`
  and `DeviseHelper` (a layout rule, not a per-file `constant-residue.json` override).
- `rbModName` of each ported class answers the Ruby name.
