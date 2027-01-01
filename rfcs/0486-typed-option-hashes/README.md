---
rfc: "0486-typed-option-hashes"
title: "Option hashes name their keys in the types"
status: closed
created: 2026-12-31
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - actionview
  - parity
  - actionpack
  - activejob
  - actionmailer
  - activesupport
  - activerecord
  - activemodel
  - i18n
  - chronic
  - dalli
clusters:
  - form-helper-pilot
  - gate
  - view-helpers
  - other-packages
related-rfcs:
  - "0149-bare-keyed-option-hashes"
  - "0242-activerecord-actionpack-type-polish"
  - "0472-without-casts-app-type-checking"
  - "0476-type-tests-for-every-package"
---

# RFC 0486 — Option hashes name their keys in the types

## Summary

Many trails methods declare their options as `Record<string, unknown>`. An app then gets no completion for the option names, and a misspelled option or a value of the wrong type compiles. This RFC gives each kind of option hash a rule for its type, applies the rules to Action View's form helpers first, and then to the other helpers and packages an app calls. An existing CI gate is extended so the number of untyped option hashes cannot rise.

The gain has a limit. Where Rails accepts any key, as it does for HTML attributes, a type can offer the right names and check their values, but it cannot reject a misspelled name.

## Motivation

Everything here was read or run on trails `main` at `a52ae9f89e` (2026-12-31), against the vendored Rails 8.1.4.1. "Ran" means it was compiled or executed; "read" means only the source was read.

### How many there are

**By grep:** 837 lines at `4d5051343c` match `(options|opts|kwargs)\??: Record<string, unknown>` in `packages/*/lib`. That includes private code and misses aliases such as `type HtmlOptions = Record<string, unknown>`.

**By the compiler (ran):** a script loaded the emitted `.d.ts` files of 137 published packages and read the type of every parameter of every exported function and public member. It left out `private`, `protected` and `@internal` ones, and counted overloads once. It looked at parameters whose name ends in `options`, `opts` or `kwargs`:

| Parameters named like options                         | Count |
| ----------------------------------------------------- | ----: |
| All whose type can hold an object                     | 2,363 |
| Accept any key and name none                          |   760 |
| The same, plus those typed `unknown`, `object`, `any` |   859 |

The 760 are on 719 methods in 60 packages. The largest are actionview 183, chronic 75, activerecord 74, dalli 59, actionpack 37, activesupport 28, i18n 21 and image-processing 21.

**What an app calls** is smaller, and no tool can count it. In Action View, leaving out mixin host interfaces and the classes under `helpers/tags/` leaves **135 parameters on 105 methods**. In other packages most of the count is internal. Chronic has 75, but an app passes options only to `Chronic.parse` and `Parser.new`. Most of Active Record's 74 are adapter internals, because its migration methods already have types.

These numbers leave out two things:

- **Methods declared as a property through an alias.** `FormBuilder#textField` and its siblings are typed that way, by one alias, `FieldHelper` (`packages/actionview/lib/helpers/form-helper.ts:551`).
- **Destructured parameters.** A parameter written `{ ...options }: Record<string, unknown>` has no name to match. The script found 42 whose type names no key: turbo 18, image-processing 10, i18n 4, activestorage 3, actionview 2, mini-magick 2, and one each in three more. The two in Action View are `translate` and `localize`, the `t` and `l` of every view.

### Which kinds there are

The 135 in Action View were sorted by reading the Ruby bodies. The examples of the last two kinds come from other packages:

| Kind                                                                                        | Example                             | Action View |
| ------------------------------------------------------------------------------------------- | ----------------------------------- | ----------: |
| **Attributes:** some keys are read, and every other key becomes an HTML attribute           | `text_field`, `link_to`'s third     |          96 |
| **Read and dropped:** a fixed list of keys is read, and any other key is ignored            | `select`'s `options`, `date_select` |          31 |
| **Passed on:** the whole hash goes to another method or object                              | `cache`, `sanitize`, `form_for`     |           8 |
| **Closed:** Ruby raises on an unknown key, through `assert_valid_keys` or keyword arguments | `add_index`, `to_sentence`          |           0 |
| **Data:** the keys belong to the app, not to Rails                                          | route parameters, interpolations    |           0 |

Closed hashes are rare in the count because most have types already.

### Types that already do this

- **Closed:** `AddIndexOptions` in Active Record, with a type test that rejects `algorithim` (`packages/activerecord/dx-tests/migration-options.test-d.ts`).
- **Named keys, others allowed:** `UrlForHashOptions` in Action Pack (`action-dispatch/routing/url-for.ts:65`) and `CacheOptions` in Active Support (`cache/index.ts:6`).
- **Read and dropped, typed as closed:** `DistanceOfTimeOptions` and `TruncateOptions` in Action View. See question 1.

### A fault in the URL helpers that comes first

`url-helper.ts` still reads four options in Ruby's spelling: `authenticity_token`, `form_class`, `reply_to` and `country_code`. The repo's rule is camelCase option keys (RFC 0149), and the form helpers follow it. Ran:

```text
phoneTo("123", "P", { countryCode: "01" })   → <a countryCode="01" href="tel:123">P</a>
phoneTo("123", "P", { country_code: "01" })  → <a href="tel:+01123">P</a>
```

A type that named `countryCode` would therefore be wrong today. `url-helpers-read-camelcase-option-keys` fixes this before those helpers get types. It is the only run-time change in this RFC (question 3).

## Design

### What each type shape does

Small examples were compiled with the repo's TypeScript (7.1.1-rc). Completion was checked with the TypeScript 5 language service.

| Shape                                                       | Offers the names | Rejects a wrong value | Rejects a misspelled key | Accepts every attribute Rails does  |
| ----------------------------------------------------------- | ---------------- | --------------------- | ------------------------ | ----------------------------------- |
| `Record<string, unknown>` (today)                           | no               | no                    | no                       | yes                                 |
| Named keys `& Record<string, unknown>`                      | yes              | yes                   | **no**                   | yes                                 |
| Named keys, listed attributes, `data-*` and `aria-*`        | yes              | yes                   | yes                      | **no:** `hx-get`, `x-on:click`      |
| The same, plus any key containing `-`, `:` or a leading `@` | yes              | yes                   | yes                      | **no:** `frame` on a custom element |
| Named keys only                                             | yes              | yes                   | yes                      | not applicable                      |

So no pattern or attribute list catches misspellings without also rejecting something Rails accepts. Attribute hashes use the second row.

Two more results from the same examples:

- **Existing callers keep compiling.** A variable typed `Record<string, unknown>` is accepted by every shape. The check applies to a hash written in the call.
- **Use `type`, not `interface`.** A `type` can be passed on to a method that still takes `Record<string, unknown>`. An `interface` cannot, and would need a cast.

### The rule for each kind

| Kind             | Type                                                                                                  |
| ---------------- | ----------------------------------------------------------------------------------------------------- |
| Attributes       | The keys Ruby reads, `& HtmlAttributes`                                                               |
| Read and dropped | The keys Ruby reads, and nothing else, or `& Record<string, unknown>` (question 1)                    |
| Passed on        | The receiving method's own option type, with `Omit` for a key this method removes. Never a copy of it |
| Closed           | The keys Ruby allows, and nothing else                                                                |
| Data             | Left open, with a `PERMANENT` receipt (see "The gate")                                                |

`HtmlAttributes` is one shared type in `tag-helper.ts`. It lists common attribute names for completion, in the spelling HTML uses (`maxlength`, not `maxLength`), and is open to any other key. The list comes from two vendored files: `BOOLEAN_ATTRIBUTES` in Rails' `tag_helper.rb`, and the attribute list in Loofah's `html5/safelist.rb`. Its values are `unknown`, because Rails renders any object as an attribute value.

### Rules for every story

- **Types only.** No run-time change, apart from the one story above.
- **Names come from the vendored Ruby.** Read the method body and every method it passes the hash to. Cite the lines in the PR. The Rails comment block alone is not enough. It leaves out keys such as `skip_default_ids`, and for `time_field_tag` it lists `include_seconds`, which the body never reads.
- **Names match what trails reads.** Check that the TypeScript body reads the camelCase key. If it does not, file the fault and leave that key out until it is fixed.
- **Never narrower than Ruby.** Where Ruby branches on a value, the type covers each branch. Where Ruby prints a value as an attribute, the type is `unknown`. Where a parameter accepts a ruby-compat `Hash` today, it still does. Questions 1 and 2 ask for two limits to this rule. Nothing else may depart from it.
- **Flags are `boolean | null`, and names such as `method` are strings**, if question 2 is answered as recommended.
- **No new casts.** The double-cast gate already holds this.
- **Read the option-key report.** Once `option-key-report-reads-open-types` has landed, each PR fixes the new `missingInTs` rows for its own types, or lists them with the reason each is a false positive. The report is advisory, so CI does not do this.

### Type tests

Each story adds to `packages/<pkg>/dx-tests/`, the harness from RFC 0476, which reads the built declarations. For each option type:

- a valid call with a Rails key and, for an attribute hash, an unlisted attribute such as `hx-get`;
- a wrong value for a Rails key, under `// @ts-expect-error`. Most examples in the stories use a flag, so they assume question 2's recommendation. If it is refused, use a key whose wrong value makes Ruby raise;
- a misspelled key under `// @ts-expect-error`, only where the kind is closed.

### The gate

`pnpm parity:types:unknown` (`packages/parity/lib/unknown-count.ts`) already builds the base branch, compares each `.d.ts` file with it, and holds two counts. It does not see option hashes: it reads what a member returns, and callback parameters typed `never`. This RFC adds a third count to the same command, so CI needs no second build.

- **What counts:** a parameter of an exported function or public member whose type accepts any key and names none, if it is destructured, or is named `options`, `opts` or `kwargs` or ends in one of those. `unknown`, `object` and `any` count too, so replacing a `Record` with `unknown` does not pass. Aliases are followed, as for the `never` count.
- **Why by name:** parameters keep Rails' names in this repo, and counting every parameter would add 240 Rack `env` hashes that are correctly open.
- **The receipt:** `@openOptions <parameter> PERMANENT` in the JSDoc of a method where there is no key to name, or `@openOptions <parameter> CONVERGEABLE <story-id>`. This is the existing `@returnsUnknown` receipt plus the parameter's name, because a method can have two option hashes. `PERMANENT` fits two cases: the keys belong to the app, as in route parameters, or Ruby takes a hash and reads no key an app would pass, as in `create_enum`.
- **What it misses:** naming one key is enough to leave the count. The type tests and review cover that.

`parity:api` also compares the option names a Ruby method reads with the ones the TypeScript type declares. Today it skips any type that accepts other keys, so most of the types added here would not be checked. `option-key-report-reads-open-types` changes that. The report stays advisory.

### Cost of type checking

- **Chat example (ran):** `trails-tsc` was timed on `examples/chat` (90 views) with a prototype of the Action View types and without it, alternating. Over four runs each, CPU time was 3.7 to 4.4 s without and 3.8 to 4.1 s with. The app compiled with no change.
- **Synthetic file (ran):** 20,000 calls took about 0.9 s with `Record`, and 1.5 to 2.4 s with about 95 named keys. The machine was busy, so read this only as a small cost per call.

The pilot measures this again with the final types.

## Non-goals

- **Hashes under other names:** 910 more open parameters are called `env`, `attributes`, `params`, `payload` and so on. Most are data.
- **Options given as positional `unknown`:** `label(name, contentOrOptions)` and `contentTag(name, contentOrOptionsWithBlock)` need overloads, which is a different change. The stories type only the parameters named in them.
- **Column names in `where` and `order`:** already done, by `order-where-hash-keys-unchecked-against-columns` in RFC 0472.
- **Migration options that are too narrow:** open, as `migration-option-types-accept-what-rails-accepts` in the RFC "Active Record answers what Rails answers".
- **Session options:** open, as `type-request-session-options-as-session-options` in RFC 0291.
- **How a `data` hash spells its keys:** already settled. `data: { sortMenu: true }` renders `data-sort-menu`; see `tag-helper-data-camelcase-key-emits-camel-attribute` in RFC 0293, closed as fixed.
- **Key spelling and Symbols:** settled by RFCs 0149 and 0466. RFC 0261 types what `render json:` returns, which is a different hash.

## Alternatives considered

- **A closed list of HTML attributes that an app can extend:** it catches misspellings, but rejects valid Rails calls until the app adds a declaration.
- **Declaring Ruby's spelling as an error, as in `include_blank?: never`:** it catches one likely mistake and rejects nothing Rails renders. But editors then offer both spellings in completion (ran).
- **A lint rule on attribute names in `.tse` views:** it could warn without rejecting. It is separate from the types, and can be proposed later.
- **A new gate:** it would build the base branch a second time.

## Rollout

1. **Pilot.** `form-field-helpers-type-their-options` first: it adds `HtmlAttributes`, settles how a type is written, and reports the type-checking time. Then, in any order, `select-helpers-type-their-options`, `form-with-and-form-for-type-their-options` and `form-tag-helpers-type-their-options`.
2. **Gate.** `open-option-hash-count-cannot-rise` depends on nothing and can land alongside the pilot. `option-key-report-reads-open-types` follows the first pilot story.
3. **View helpers.** `url-helpers-read-camelcase-option-keys`, then `url-helpers-type-their-options`. Also `tag-helpers-type-their-options`, `asset-tag-helpers-type-their-options`, `date-helpers-type-their-options`, `translation-helpers-name-their-options` and `cache-helpers-take-cache-options`. The last one waits for `cache-stores-share-one-options-type` in phase 4, which completes the type it uses.
4. **Other packages**, in order of how often an app meets them:
   - `controller-option-hashes-name-their-keys` (also needs the gate, for its receipts)
   - `job-and-mailer-delivery-options-name-their-keys`
   - `cache-stores-share-one-options-type`
   - `schema-query-and-enum-options-name-their-keys` (the same)
   - `model-error-options-name-their-keys`
   - `chronic-parse-options-are-typed`
   - `dalli-request-options-are-typed`

The rest of i18n, image-processing, turbo, trailties, inertia, flipper, warden and the smaller packages have no story, because their Ruby was not read for this RFC. The gate holds their counts.

## Verification

| Measure                                                                       |                           Now |                                            Target |
| ----------------------------------------------------------------------------- | ----------------------------: | ------------------------------------------------: |
| App-facing Action View option parameters that name no key and have no receipt | 137: the 135, and `t` and `l` |                                                 0 |
| Packages where a new untyped option hash fails CI                             |                             0 |                                               all |
| CPU time to type-check `examples/chat`, compared with before the pilot        |                             — |                                   at most 5% more |
| Option parameters that name no key, all packages, by the gate's `--list`      |     count when the gate lands | at least 250 fewer, counted from before the pilot |

The script behind the 760 is not committed, so the last measure uses the gate's own `--list`. The expected fall is 135 in Action View, 75 in Chronic, 59 in Dalli and about 25 elsewhere.

## Open questions

All three must be answered before this RFC becomes active, because the stories' types depend on them.

1. **Does Ruby "accept" a key it ignores?** `select("post", "author", [], { class: "wide" })` runs in Rails, but the class is silently lost, because it belongs in the fourth argument. Closing the type of a read-and-dropped hash would catch this common mistake. It would also reject a call that Ruby runs. **Recommendation:** close them. `DistanceOfTimeOptions` and `TruncateOptions` are already closed this way. If the answer is no, these types keep `& Record<string, unknown>`.
2. **May a type leave out a value that Ruby coerces but Rails does not document?** Ruby tests a flag for truthiness, so `multipart: "yes"` and `multipart: 1` both work, and it would print `method: 5`. **Recommendation:** yes. Type flags as `boolean | null` and names as strings. `TruncateOptions` already does this. If the answer is no, flags are `unknown`, and the types offer names but check few values.
3. **Should the run-time fix to the URL helpers stay in this RFC, and drop the old spelling at once?** `url-helpers-read-camelcase-option-keys` makes `form_class` stop working, and `examples/electron-writebook` uses it. **Recommendation:** keep it here, and accept only camelCase, as the form helpers do. The alternative is to move the story to RFC 0293 and depend on it.

## Changelog

- 2026-12-31: initial RFC
