---
rfc: "0000-ruby-symbols-in-data-positions"
title: "Ruby Symbols in data positions: a string is always a String"
status: draft
created: 2026-12-27
updated: 2026-12-27
owner: "@deanmarano"
packages:
  - actioncable
  - actionpack
  - actionview
  - activejob
  - activemodel
  - activerecord
  - activesupport
  - builder
  - hashie
  - i18n
  - lograge
  - msgpack
  - oauth2
  - paper-trail
  - parity
  - ruby-compat
  - solid-queue
  - trails-i18n
clusters:
  - builder
  - rule-and-tooling
  - ruby-compat-core
  - serializers
  - values
  - close
related-rfcs:
  - "0082-ruby-ts-idiom-conversion-classes"
  - "0149-bare-keyed-option-hashes"
  - "0195-msgpack-differential-parity-rig"
  - "0316-i18n"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` assigns the number. -->

# RFC — Ruby Symbols in data positions: a string is always a String

## Summary

trails spells a Ruby Symbol as a string with a leading colon (`":short"`) where Ruby tells a Symbol
from a String. That is safe for a literal in source code. It is unsafe for text a user typed, because
`":)"` or `":admin"` is then read as a Symbol. This RFC changes one place: where a value can be user
data, a string is always a Ruby String, and a Ruby Symbol is `Symbol.for("name")`. Names, option keys
and code-only positions do not change.

The work is 17 stories, about 6,450 estimated lines. The first fixes Builder and
depends on nothing.

## Motivation

Evidence is in the audit `js-symbols-strategy` on trailmap (2026-12-27), measured at trails
`aace1b9fc3` with ruby 3.3.11. Each input below is a plain String.

| Input                              | Ruby / Rails               | trails                           |
| ---------------------------------- | -------------------------- | -------------------------------- |
| `xml.title(":hi there")` (Builder) | `<title>:hi there</title>` | `<title:hi there/>`              |
| Active Job argument `":)"`         | a String                   | stored as the Symbol `)`         |
| `YAML.dump(":)")`                  | quoted                     | unquoted, so Ruby loads a Symbol |
| `safeLoad(dump({ a: ":)" }))`      | works                      | raises `DisallowedClass`         |
| request parameter `:admin`         | the key `:admin`           | read as `admin`                  |
| `IntegerType#cast(":5")`           | `0`                        | `null`                           |
| I18n interpolation of `":)"`       | `:)`                       | `)`                              |
| `toXml({ note: ":hi" })`           | a string node              | `type="symbol"`, colon lost      |
| `redirectTo(":admin")`             | a relative path            | calls `adminUrl()`               |

The fault has been fixed at single call sites before. Leading colons were stripped from database
writes, which corrupted this repo's own titles (trails#7085), and `":memory:"` became `"memory:"`
(trails#11416). The cause stayed.

The colon form was chosen on 2026-08-03 (trails#6004) because a JS `Symbol` did not read as a Ruby one
and no other package used it. User data that starts with a colon was not considered.

About 273 lines in shipped code test for or strip a colon. 99 of them, in 44 files, are in files that
handle runtime data. That split was made by file, not by reading each body;
`audit-remaining-colon-tests-for-request-data` finishes it.

## Design

A Ruby Symbol has one spelling per position:

| Position                                                                                           | Spelling                | Example                                               |
| -------------------------------------------------------------------------------------------------- | ----------------------- | ----------------------------------------------------- |
| **Name, option key, closed option value**: Ruby does not tell the types apart                      | bare string (unchanged) | `hasMany("posts", { dependent: "destroy" })`          |
| **Code-only**: Ruby does tell them apart, and a developer writes the value                         | `":name"` (unchanged)   | `beforeAction(":requireLogin")`, `status: ":created"` |
| **Data**: Ruby tells them apart, and the value can come from a user, a file, a queue or a database | `Symbol.for("name")`    | `performLater(Symbol.for("fast"))`                    |

Rules for a data position:

- The Symbol arm is `typeof x === "symbol"`, and the name is `x.description`. No new helper is needed.
- Every string takes the String arm. The content is never inspected.
- A Symbol key is a JS symbol key of a ruby-compat `Hash`. A plain object's keys are Strings, because
  `Object.keys` and `JSON.stringify` skip a symbol key without an error.
- A value that crosses from a code-only position into data is converted where it crosses, by the caller
  that knows it is a Symbol.
- `rbInspect(":name")` still prints `:name`. It affects display only.

### Stories

| Story                                                | Cluster          | Est. lines |
| ---------------------------------------------------- | ---------------- | ---------: |
| `builder-colon-text-is-a-string`                     | builder          |        250 |
| `data-symbol-rule-in-claude-md`                      | rule-and-tooling |        150 |
| `ruby-compat-core-answers-a-js-symbol`               | ruby-compat-core |        450 |
| `psych-tells-a-symbol-from-colon-text`               | serializers      |        650 |
| `marshal-tells-a-symbol-from-colon-text`             | serializers      |        250 |
| `active-job-arguments-tell-a-symbol-from-colon-text` | serializers      |        400 |
| `msgpack-tells-a-symbol-from-colon-text`             | serializers      |        400 |
| `hash-key-conversion-keeps-a-leading-colon`          | values           |        600 |
| `numeric-casts-read-colon-text-as-a-string`          | values           |        150 |
| `to-xml-types-only-a-real-symbol`                    | values           |        250 |
| `i18n-translation-values-tell-a-link-from-text`      | values           |        600 |
| `url-arguments-read-colon-text-as-a-path`            | values           |        450 |
| `gem-ports-tell-a-symbol-from-colon-text`            | values           |        600 |
| `audit-remaining-colon-tests-for-request-data`       | close            |        150 |
| `shared-dispatchers-stop-reading-the-colon`          | close            |        500 |
| `parity-comparers-accept-a-js-symbol`                | rule-and-tooling |        300 |
| `lint-no-colon-test-in-data-positions`               | rule-and-tooling |        300 |

Interpolated I18n values are already filed as `i18n-interpolation-keeps-a-leading-colon-in-data`
(RFC 0316) and are not filed again here.

## Non-goals

- **JS symbols for names, options or callbacks:** see Alternatives.
- **Option hash keys:** RFC 0149's bare camelCase keys stay.
- **The Mapper's colon paths:** `post ":action"` is written with a slash, as ruled on 2026-11-06. Routes are
  code-only.
- **Byte equality of `Marshal` with MRI for plain objects:** already out of scope.

## Alternatives considered

- **Every Ruby Symbol is `Symbol.for("name")`.** Changes almost every line of a user's app.
  `Symbol.for("destory")` type-checks, where today's string options catch the typo. `JSON.stringify` drops
  symbols without an error, and interpolation, `structuredClone` and default `sort` throw.
- **A JS symbol wherever Ruby tells the types apart.** One spelling fewer than this RFC, and no line to
  draw between code and data. It touches about 12,650 literals in 1,535 files, and makes common calls
  such as `beforeAction` and `includes` longer.
- **Drop the Symbol arm in data positions.** Cheapest. A job argument or YAML value could no longer be a
  Symbol.
- **An interned `Sym` object.** It interpolates and serializes better than a JS symbol. It needs a global
  registry to survive duplicate packages, `structuredClone` turns it into a plain object without an
  error, and `typeof` does not tell it from other objects.
- **Keep patching call sites.** This is what trails#7085 and trails#11416 did.

## Rollout

1. `builder-colon-text-is-a-string`, on its own and first.
2. `data-symbol-rule-in-claude-md`, then `ruby-compat-core-answers-a-js-symbol` and `parity-comparers-accept-a-js-symbol`.
3. The serializers: `psych-tells-a-symbol-from-colon-text`, `marshal-tells-a-symbol-from-colon-text`,
   `active-job-arguments-tell-a-symbol-from-colon-text`, `msgpack-tells-a-symbol-from-colon-text`.
4. The values: `hash-key-conversion-keeps-a-leading-colon`, `numeric-casts-read-colon-text-as-a-string`,
   `to-xml-types-only-a-real-symbol`, `i18n-translation-values-tell-a-link-from-text`,
   `url-arguments-read-colon-text-as-a-path`, `gem-ports-tell-a-symbol-from-colon-text`.
5. `audit-remaining-colon-tests-for-request-data`, `shared-dispatchers-stop-reading-the-colon`, then
   `lint-no-colon-test-in-data-positions`.

## Verification

- Every row of the Motivation table gives the Ruby result, each pinned by a test that fails on
  `aace1b9fc3`.
- The lint rule reports 0 colon tests in the converted files, with no disable comments.
- The count of colon tests on data goes from 99 lines to 0, apart from any line the audit story
  reclassifies as code-only.
- No parity mark rises.

## Open questions

Each needs the operator's answer before this RFC becomes `active`.

1. **Is a third spelling acceptable?** This is the main cost: people must know which position they are
   in. Recommendation: yes, because common calls do not change. The other choice is a JS symbol wherever
   Ruby tells the types apart.
2. **`Symbol.for` or an interned `Sym` object?** Recommendation: `Symbol.for`, because `typeof` tells it from
   data and it needs no registry of ours. The audit put this at about 70% confidence.
3. **Does this replace the msgpack ruling of 2026-11-16 and hashie's colon keys?** Recommendation: yes, both
   are data positions. The stories assume it.
4. **Are `redirectTo`, `urlFor` and `linkTo` data positions?** Recommendation: yes. `":back"` becomes
   `Symbol.for("back")`, which app code will notice.

`builder-colon-text-is-a-string` depends on none of these.

## Changelog

- 2026-12-27: initial RFC, from the `js-symbols-strategy` audit.
