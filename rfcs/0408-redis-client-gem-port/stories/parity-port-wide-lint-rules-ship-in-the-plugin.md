---
title: "The lint rules that apply to any port ship in the parity ESLint plugin"
status: in-progress
updated: 2026-12-23
rfc: "0408-redis-client-gem-port"
cluster: parity-outside-monorepo
packages: [parity, scripts]
deps: [parity-tooling-runs-outside-the-monorepo]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#11768
claim: "2026-12-23T16:01:13Z"
assignee: "parity-tooling-runs-outside-the-monorepo"
blocked-by: null
closed-reason: null
---

## Context

`@blazetrails/parity/eslint` exports the 15 rules that read parity data. The rules that make a port correct in JavaScript are in trails' root `eslint/` instead, and `parity promises` counts findings of two of them, so that gate cannot run without them. A Sidekiq port is mostly async code and needs them more than most packages.

## Acceptance criteria

- [ ] The plugin also exports `no-floating-maybe-promise`, `constructor-creates-no-promise`, `no-swallowed-rejection`, `no-getter-called-as-method`, `no-native-date`, `no-node-builtins`, `no-process-bypass`, `no-bare-ruby-compat-import` and `no-raw-control-bytes`, with their rule ids unchanged. A rule that turns out to be tied to trails stays, with the reason in the PR.
- [ ] Rules about trails' own test schema, SQL or thor stay in the root `eslint/`.
- [ ] Rules that read manifests read those of the repository they run in, through `configureParityPlugin`.
- [ ] `parity promises` and `parity lint:counts` run in a repository outside trails.
- [ ] `pnpm lint` in trails reports the same findings as before.
