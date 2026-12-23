---
title: "flipper: port the expression functions and SemVer"
status: ready
updated: 2026-12-23
rfc: "0407-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-typecast-serializers-and-sync-version"]
deps-rfc: []
est-loc: 660
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 4 and 6. The 20 classes under `Flipper::Expressions`.
`FeatureEnabled` calls back into the resolver, so it is async.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/expressions/all.rb` (9 lines)
- `lib/flipper/expressions/any.rb` (9 lines)
- `lib/flipper/expressions/boolean.rb` (9 lines)
- `lib/flipper/expressions/comparable.rb` (18 lines)
- `lib/flipper/expressions/equal.rb` (9 lines)
- `lib/flipper/expressions/feature_enabled.rb` (38 lines)
- `lib/flipper/expressions/greater_than.rb` (9 lines)
- `lib/flipper/expressions/greater_than_or_equal_to.rb` (9 lines)
- `lib/flipper/expressions/less_than.rb` (9 lines)
- `lib/flipper/expressions/less_than_or_equal_to.rb` (9 lines)
- `lib/flipper/expressions/not_equal.rb` (9 lines)
- `lib/flipper/expressions/now.rb` (9 lines)
- `lib/flipper/expressions/number.rb` (11 lines)
- `lib/flipper/expressions/percentage.rb` (11 lines)
- `lib/flipper/expressions/percentage_of_actors.rb` (21 lines)
- `lib/flipper/expressions/property.rb` (9 lines)
- `lib/flipper/expressions/random.rb` (11 lines)
- `lib/flipper/expressions/sem_ver.rb` (24 lines)
- `lib/flipper/expressions/string.rb` (9 lines)
- `lib/flipper/expressions/time.rb` (27 lines)
- `lib/flipper/sem_ver.rb` (88 lines)
- `spec/flipper/sem_ver_spec.rb` (13 lines, 2 examples)
- `spec/flipper/expressions/all_spec.rb` (15 lines, 3 examples)
- `spec/flipper/expressions/any_spec.rb` (15 lines, 3 examples)
- `spec/flipper/expressions/boolean_spec.rb` (15 lines, 9 examples)
- `spec/flipper/expressions/equal_spec.rb` (24 lines, 5 examples)
- `spec/flipper/expressions/greater_than_or_equal_to_spec.rb` (33 lines, 7 examples)
- `spec/flipper/expressions/greater_than_spec.rb` (34 lines, 7 examples)
- `spec/flipper/expressions/less_than_or_equal_to_spec.rb` (33 lines, 7 examples)
- `spec/flipper/expressions/less_than_spec.rb` (37 lines, 8 examples)
- `spec/flipper/expressions/not_equal_spec.rb` (15 lines, 3 examples)
- `spec/flipper/expressions/now_spec.rb` (11 lines, 2 examples)
- `spec/flipper/expressions/number_spec.rb` (27 lines, 5 examples)
- `spec/flipper/expressions/percentage_of_actors_spec.rb` (26 lines, 5 examples)
- `spec/flipper/expressions/percentage_spec.rb` (21 lines, 4 examples)
- `spec/flipper/expressions/property_spec.rb` (13 lines, 2 examples)
- `spec/flipper/expressions/random_spec.rb` (15 lines, 2 examples)
- `spec/flipper/expressions/string_spec.rb` (11 lines, 2 examples)
- `spec/flipper/expressions/time_spec.rb` (71 lines, 13 examples)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] Comparisons follow Ruby, not JS: `"5" < 10` and any ordering comparison
      with `nil` are false, never coerced (`expressions/comparable.rb`). Times
      compare as `Time`, versions through `SemVer#<=>`.
- [ ] `FeatureEnabled` keeps its set of features under evaluation per async
      call chain, not per Thread (RFC § Design 4), with a trails test that
      evaluates two dependent features concurrently.
