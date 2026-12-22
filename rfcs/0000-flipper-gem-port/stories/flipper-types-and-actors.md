---
title: "flipper: port Actor, Identifier, Groups and the types"
status: draft
updated: 2026-12-22
rfc: "0000-flipper-gem-port"
cluster: flipper-core
packages: ["flipper"]
deps: ["flipper-typecast-serializers-and-sync-version"]
deps-rfc: []
est-loc: 490
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 5 and 8. `Types::Actor` overrides `respond_to?` and defines
`method_missing`, so it is a Proxy on the prototype chain with `isRespondTo`.
`Types::Group` reads the block's arity. `spec/spec_helper.rb` starts here with
its `a percentage` examples and per-example reset; its requires and resets for
the adapters, API, UI and Cloud are added by the stories that port them.

Upstream files, in `vendor/flipper/v1.5.1/`:

- `lib/flipper/actor.rb` (23 lines)
- `lib/flipper/identifier.rb` (17 lines)
- `lib/flipper/groups.rb` (66 lines)
- `lib/flipper/type.rb` (16 lines)
- `lib/flipper/types/actor.rb` (37 lines)
- `lib/flipper/types/boolean.rb` (11 lines)
- `lib/flipper/types/group.rb` (40 lines)
- `lib/flipper/types/percentage.rb` (18 lines)
- `lib/flipper/types/percentage_of_actors.rb` (6 lines)
- `lib/flipper/types/percentage_of_time.rb` (6 lines)
- `spec/flipper/actor_spec.rb` (56 lines, 8 examples)
- `spec/flipper/identifier_spec.rb` (12 lines, 1 example)
- `spec/flipper/types/actor_spec.rb` (132 lines, 15 examples)
- `spec/flipper/types/boolean_spec.rb` (23 lines, 4 examples)
- `spec/flipper/types/percentage_of_actors_spec.rb` (5 lines, 5 examples)
- `spec/flipper/types/percentage_of_time_spec.rb` (5 lines, 5 examples)
- `spec/flipper/types/percentage_spec.rb` (46 lines, 12 examples)
- `spec/spec_helper.rb` (114 lines)

## Acceptance criteria

- [ ] Every file above ported, and its specs pass under their upstream names.
- [ ] `docs/method-missing-definers.md` gains `flipper/types/actor.rb`, status
      **Proxy (proto chain)**; awaiting a wrapped actor never calls the
      actor's `then`.
- [ ] `Types::Group` calls a one-parameter block with the actor alone and any
      other block with the actor and context (`call_with_no_context?`).
