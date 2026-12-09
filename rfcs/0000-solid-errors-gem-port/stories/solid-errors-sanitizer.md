---
title: "Port SolidErrors::Sanitizer"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-core
packages: ["solid-errors"]
deps: ["solid-errors-package-scaffold-and-parity-enrollment"]
deps-rfc: []
est-loc: 330
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §6. `vendor/solid_errors/v0.9.1/lib/solid_errors/sanitizer.rb:1-105`,
adapted by the gem from honeybadger-ruby. The subscriber passes the error
message, the context hash and job arguments through it before they are
stored.

- `:4-9` — `BASIC_OBJECT`, `DEPTH`, `RAISED`, `RECURSION`, `TRUNCATED`,
  `MAX_STRING_SIZE = 65536`.
- `:11-14` — `self.sanitize`, a memoised default instance.
- `:16-18` — `initialize(max_depth: 20)`.
- `:20-68` — `sanitize(data, depth = 0, stack = nil)`: the `BasicObject`
  check, the recursion stack of `object_id`s, then a `case` on `Hash`,
  `Array` / `Set`, `Numeric` / booleans / `nil`, `String`, and everything
  else (GlobalID, then `String(data)` rescued to `RAISED`, then
  `"#<#{klass.name}>"` if the string looks like an inspect).
- `:75-103` — private `global_id`, `basic_object?`, `recursive?`,
  `sanitize_string`, `inspected?`.

The gem has no test file for the class; `context_test.rb` covers two arms of
it through the subscriber.

## Acceptance criteria

- [ ] `lib/sanitizer.ts` ports the class method for method, with the private
      helpers under their Rails names.
- [ ] The recursion stack is a `Set` of the objects, not of ids. It is
      duplicated per branch (`stack.dup`), so a value that appears twice as a
      sibling is not `[RECURSION]` and one that contains itself is.
- [ ] `Hash` covers a plain object, a `Map` and ruby-compat's `Hash`. A key
      that Ruby would hold as a Symbol is left alone; any other key is
      sanitized. The PR body says how the two are told apart for a plain
      object, whose keys are all strings.
- [ ] `Array, Set` covers both, and the result is an Array.
- [ ] `Numeric` covers `number` and `bigint`; a `Date` / `Time` value falls
      to the `else` arm and is stringified, as in Ruby.
- [ ] `basic_object?` is true for a value that cannot answer `respond_to?`:
      an object with a `null` prototype. The PR body records what else, if
      anything, takes that arm.
- [ ] The `else` arm calls `toGlobalId` when the object responds to it and
      swallows a raise (an unsaved record), then stringifies with Ruby's
      `String()` (`to_s`), answering `RAISED` when that throws.
- [ ] `inspected?` and `sanitize_string`'s `/#<(.*?):0x.*?>/` are ported
      against what `rbInspect` / `toS` render for a trails object, so an
      unsaved record is `"#<SolidErrors::Error>"`, the value
      `context_test.rb:59` asserts.
- [ ] Truncation is at 65,536 UTF-16 code units or Ruby characters; say which
      in the PR body and pin it with a test using a non-BMP character.
- [ ] `test/sanitizer.trails.test.ts` covers every arm: each marker string,
      depth 20, a `Set`, a nested recursion, a GlobalID, an object whose
      `toString` throws, object-id stripping and truncation.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/sanitizer.trails.test.ts
pnpm parity:changed
```
