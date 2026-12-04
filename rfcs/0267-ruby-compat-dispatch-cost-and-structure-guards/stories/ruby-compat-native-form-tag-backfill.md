---
title: "ruby-compat-native-form-tag-backfill"
status: blocked
updated: 2026-12-04
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-04T17:26:34Z"
assignee: "ruby-compat-native-form-tag-backfill"
blocked-by: "waits on ruby-compat-native-form-tag (trails#11096): the @nativeForm tag, generator and untagged list are not on main yet"
closed-reason: null
---

## Context

`ruby-compat-native-form-tag` added the `@nativeForm` tag, the generator
(`packages/parity/lib/ruby-compat-native-forms.ts`, `pnpm parity:ruby-compat:native-forms`)
and the lint rule `eslint/ruby-compat-native-form-tag.mjs`. It tagged the 48
rows of `eslint/ruby-compat-native-required.json` / `-candidates.json` plus
`strip`, `partition`, `isSymbol` and `rbObjRespondTo`. 499 exports in 89 files
of `packages/ruby-compat/lib` are still untagged and held by the only-shrink
`eslint/ruby-compat-native-form-untagged.json`.

## Acceptance criteria

- Every exported function in the 89 held files carries `@nativeForm <form> …`
  or `@nativeForm none`, per `packages/ruby-compat/README.md`.
- Each file leaves `eslint/ruby-compat-native-form-untagged.json` as it is
  back-filled; the list ends empty and is deleted with its `UNTAGGED_FILES` read.
- A newly tagged form without `enforced` lands in the candidates file;
  `pnpm parity:ruby-compat:native` reports its sites.
