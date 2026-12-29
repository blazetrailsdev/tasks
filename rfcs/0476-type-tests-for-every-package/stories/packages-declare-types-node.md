---
title: "Packages whose declarations need Node's types declare @types/node"
status: in-progress
updated: 2026-12-29
rfc: "0476-type-tests-for-every-package"
cluster: gates
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#12030
claim: "2026-12-29T17:35:51Z"
assignee: "packages-declare-types-node"
blocked-by: null
closed-reason: null
---

## Context

No published package declares `@types/node` as a dependency or peer, but many ship declarations that need it. Examples from the review of trails#11994: dalli's `protocol/connection-manager.d.ts` (`node:net`, `Buffer`), globalid's `verifier.d.ts` (`Buffer`) and rack-session's `encryptor.d.ts` (`NodeJS`). An app from `trails new` has `@types/node`. Another app with `skipLibCheck: true` gets `any` for those names, silently.

`scripts/package-size/consumer-types.ts` exempts it: `undeclaredImports` skips Node's builtins, and `compile` sets `types: ["node"]`.

## Acceptance criteria

- Every package whose shipped declarations name a Node builtin module or global declares `@types/node` as an optional peer, with one version range for all.
- `consumer-types.ts` fails a package that needs it and does not declare it, globals such as `Buffer` and `NodeJS` included.
- The exemption is removed from `docs/parity-gates.md`.
- A package that does not need it does not declare it.
