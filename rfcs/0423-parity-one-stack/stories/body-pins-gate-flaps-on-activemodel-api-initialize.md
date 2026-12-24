---
title: "body-pins-gate-flaps-on-activemodel-api-initialize"
status: done
updated: 2026-12-24
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11601
claim: "2026-12-24T16:44:47Z"
assignee: "body-pins-gate-flaps-on-activemodel-api-initialize"
blocked-by: null
closed-reason: null
---

## Context

The `Body-pins gate` step of `Rails API/Test Comparison` (`packages/parity/lib/api-compare/lint-body-pins.ts`) flips between runs with no relevant change. On trails#11576 it failed on 73d0141352, d362b0ff46, 29603b578e and 9ed4f850ef. It passed on 831a2fdf1a (run 50536771883). 9ed4f850ef only changed `packages/website/playground/scripts/smoke.mjs`, which the API extraction does not read. Every failure is:

    body-pins gate: 1 pin(s) record stale cross-file tsFiles.
      ~ activemodel  api.rb:initialize

The pin is `packages/activemodel/parity/body-pins.json:8`, `tsFiles: ["base.ts"]`. `recordTsFiles` (`packages/parity/lib/api-compare/body-pins.ts:294-313`) derives `tsFiles` from the `BodyHashRecord`s paired with the pin. So CI sometimes pairs `ActiveModel::API#initialize` with a different set of TS files.

I could not reproduce it locally. With a forced full build, `extract-ts-api.ts`, `compare.ts`, `compare.ts --privates` and `lint-body-pins.ts`, run with an empty `PARITY_CACHE_DIR`, report `OK (17821 pinned)`. `body-pins.ts --ts-files` rewrites nothing. CI restores `parity-cache-*` from a `restore-keys` prefix, so the cause may be cache mixing or the order in which files are visited.

## Acceptance criteria

- [ ] Find what makes the `api.rb:initialize` pairing differ between runs (cache restore, file or package iteration order, or something else)
- [ ] The pairing, and with it the body-pins gate, is deterministic for a given tree
- [ ] `packages/activemodel/parity/body-pins.json` records the pairing the deterministic extraction produces
