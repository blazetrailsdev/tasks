---
title: "Sweep rtest / symbolToS / toS / rbObjAsString to their native forms on native receivers"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "activerecord", "actionpack", "activesupport", "thor"]
deps: []
deps-rfc: []
est-loc: 600
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: sweep, not a bug"
---

## Context

From audit `ruby-compat-native-forms` (trailmap, 2026-12-03). These were measured by temporarily listing the helpers in `eslint/ruby-compat-native-required.json` and running the typed rule over every file outside ruby-compat that imports ruby-compat. Each helper's native form is identical on the receivers the rule proves native.

| helper                                                   | native sites | native form                | top packages                                                    |
| -------------------------------------------------------- | ------------ | -------------------------- | --------------------------------------------------------------- |
| `rtest(x)` (`ruby-compat/lib/object.ts:2049`)            | 103          | `x != null && x !== false` | thor 56, activerecord 38                                        |
| `symbolToS(s)` (`lib/symbol.ts:40`, body `sym.slice(1)`) | 101          | `s.slice(1)`               | actionpack 24, activesupport 16, actionview 12, activerecord 12 |
| `toS(s)` on `string`                                     | 68           | `s`                        | activerecord 24, thor 14, raabro 8                              |
| `rbObjAsString(s)` on `string`                           | 62           | `s`                        | thor 23, mail 12, activejob 7                                   |

Parity is unaffected: `to_s` is in `NO_JS_CALL_FORM` (`packages/parity/lib/api-compare/compare.ts:427`), so no call row appears.

## Acceptance criteria

- Add `rtest`, `symbolToS`, `toS`, `rbObjAsString` to `ruby-compat-native-required.json` (kinds: `rtest` any; the other three `["string"]`).
- Every reported site is converted to the native form. A site that must keep the helper takes an `eslint-disable-next-line` naming the reason.
- Remove the dead `["Symbol#to_s", { tsExport: "symbolToS", receiver: "symbol" }]` row from `RECEIVER_KEYED_RUBY_COMPAT_EXPORTS` (`packages/parity/lib/ruby-compat.ts`), unless removing it reds a gate.
- `pnpm parity:changed` is green.
