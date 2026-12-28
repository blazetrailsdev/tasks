---
title: "flipper-expression-time-random-and-percentage"
status: in-progress
updated: 2026-12-28
rfc: "0407-flipper-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11973
claim: "2026-12-28T04:04:03Z"
assignee: "flipper-expression-time-random-and-percentage"
blocked-by: null
closed-reason: null
---

## Context

Split from `flipper-expression-functions` for the LOC ceiling. The other 15 expression classes and `SemVer` are ported there. The finished code for this story, with its specs passing, is on the local branch `flipper-expression-time-random-and-percentage-wip` (one commit; take only the files below).

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/expressions/now.rb`, `percentage.rb`, `percentage_of_actors.rb`, `random.rb`, `time.rb`
- `spec/flipper/expressions/now_spec.rb`, `percentage_spec.rb`, `percentage_of_actors_spec.rb`, `random_spec.rb`, `time_spec.rb`

They need these changes outside flipper:

- `kernelRand` (`packages/ruby-compat/lib/kernel-rand.ts`) passes `max` to `BigInt`. MRI converts it with `rb_to_int` (`vendor/ruby/v3.3.11/random.c`, `rb_f_rand`; `object.c:3233`), so `rand("abc")` is a `TypeError` and `rand(Float::INFINITY)` a `FloatDomainError`.
- `packages/date/lib/date.ts` and `time.ts`: `ajd` on the `PlainDate` and `PlainDateTime` seats and `toTime` on the `ZonedDateTime` seat, so `Expressions::Time` reads a Temporal value.

## Acceptance criteria

- [ ] The five functions are ported and are members of `Flipper.Expressions`, and their specs pass under their upstream names.
- [ ] A trails test pins a `PercentageOfActors` bucket for a non-ASCII actor against the Ruby gem.
- [ ] `kernelRand` converts `max` with `rb_to_int`.
- [ ] `packages/flipper/README.md` no longer says "most of the expression functions".
