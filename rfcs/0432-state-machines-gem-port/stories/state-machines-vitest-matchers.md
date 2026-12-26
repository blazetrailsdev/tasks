---
title: "Vitest matchers for events, states and transitions"
status: in-progress
updated: 2026-12-26
rfc: "0432-state-machines-gem-port"
cluster: state-machines-tools
packages: ["vitest-matchers"]
deps: ["state-machines-generated-helpers"]
deps-rfc: []
est-loc: 590
priority: null
pr: trails#11872
claim: "2026-12-26T01:47:38Z"
assignee: "state-machines-vitest-matchers"
blocked-by: null
closed-reason: null
---

## Context

Port of `state_machines-rspec` as Vitest matchers, exported from
`@blazetrails/vitest-matchers/state-machines-rspec` (RFC § 8). The `i18n-spec` matchers in the same
package are the precedent for layout and registration.

```ts
await expect(vehicle).toHandleEvents("ignite", { when: "parked" });
await expect(vehicle).toTransitionFrom("parked", { toState: "idling", onEvent: "ignite" });
```

A matcher that puts the object in a state or fires an event is async.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines-rspec/v0.6.0/lib/`:

- `state_machines-rspec.rb` (11 lines)
- `state_machines_rspec.rb` (1 line)

`vendor/state-machines-rspec/v0.6.0/lib/state_machines_rspec/`:

- `state_machines_introspector.rb` (61 lines)
- `version.rb` (3 lines)

`vendor/state-machines-rspec/v0.6.0/lib/matchers/events/`:

- `handle_event.rb` (29 lines)
- `matcher.rb` (58 lines)
- `reject_event.rb` (29 lines)

`vendor/state-machines-rspec/v0.6.0/lib/matchers/states/`:

- `have_state.rb` (38 lines)
- `matcher.rb` (43 lines)
- `reject_state.rb` (28 lines)

`vendor/state-machines-rspec/v0.6.0/lib/matchers/transitions/`:

- `transition_from.rb` (72 lines)

`vendor/state-machines-rspec/v0.6.0/spec/`:

- `spec_helper.rb` (10 lines)

`vendor/state-machines-rspec/v0.6.0/spec/matchers/transitions/`:

- `transition_from_spec.rb` (150 lines, 12 tests)

## Acceptance criteria

- [ ] `toHandleEvents`, `toRejectEvents`, `toHaveStates`, `toRejectStates` and `toTransitionFrom` exist with upstream's options, failure messages and singular aliases.
- [ ] `vitest-matchers` gains no dependency on the state-machines packages, except as a dev dependency.
- [ ] Every test above is ported under its upstream name and passes, less the `PERMANENT-SKIP` groups in RFC § Non-goals.
