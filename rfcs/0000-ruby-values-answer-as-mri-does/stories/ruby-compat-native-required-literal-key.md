---
title: "Teach ruby-compat-native-required a literal-key arm, then sweep fetch / hashAref / slice / except"
status: draft
updated: 2026-12-07
rfc: "0000-ruby-values-answer-as-mri-does"
cluster: native-js-and-speed
packages:
  [
    "actionpack",
    "actionview",
    "activemodel",
    "activerecord",
    "activesupport",
    "i18n",
    "parity",
    "rack-session",
    "ruby-compat",
    "solid-queue",
  ]
deps: []
deps-rfc: []
est-loc: 700
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

From audit `ruby-compat-native-forms` (trailmap, 2026-12-03). The largest group of native-receiver sites are the keyed Hash helpers. They have a native form only with a literal key, and only for the right argument count (CLAUDE.md, "Hash calls on a plain object"):

| helper     | native sites                                                          | native form, literal key only                                                                       |
| ---------- | --------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `fetch`    | 192 (activerecord 67, activesupport 32, actionview 18, actionpack 10) | `Object.hasOwn(h, "k") ? h.k : d`, two-argument form only (the one-argument form raises `KeyError`) |
| `hashAref` | 52 (activerecord 14, rack-session 11, i18n 6)                         | `h.k ?? null`, where a miss must read `null`                                                        |
| `slice`    | 50 (solid-queue 23, activerecord 9)                                   | destructure                                                                                         |
| `except`   | 33 (actionpack 8, activemodel 6)                                      | rest-destructure                                                                                    |

`eslint/ruby-compat-native-required.mjs` checks only the receiver type and `maxArgs`, so it cannot tell a literal key from a computed one (`__proto__`, `Object.prototype` names) or exactly two arguments from fewer. The `Hash#fetch` native credit exists already (`NATIVE_HASH_FORM_SPELLINGS`). `Hash#slice` → destructure has none; `except` has `except@typed`.

## Acceptance criteria

- Add row options to the rule: `literalKey` (argument 2 must be a string literal that is not an `Object.prototype` member name, and every key argument when there are several) and `args` (exact argument count). Add tests in its rule test.
- Add the `Hash#slice` destructure credit in `enumerable-idioms.ts`.
- List `fetch` (`args: 3`, `literalKey`), `hashAref`, `slice`, `except` with `kinds: ["object"]`, and convert every reported site.
- `pnpm parity:changed` is green, with no new call or args rows.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

None of the four helpers is in the enforced list, and the rule has no literal-key option. The site counts are from 2026-12-03, so count again first. `slice` skips an absent key and a destructure does not, so convert it only where every key is present. `eslint/ruby-compat-native-required.json` is generated now: put `enforced` on the helper's `@nativeForm` tag in ruby-compat and run `pnpm parity:ruby-compat:native-forms`, instead of editing the JSON.
