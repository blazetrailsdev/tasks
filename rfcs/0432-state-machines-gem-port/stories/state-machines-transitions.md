---
title: "Transition, TransitionCollection and TransitionClaim"
status: in-progress
updated: 2026-12-25
rfc: "0432-state-machines-gem-port"
cluster: state-machines-core
packages: ["state-machines"]
deps: ["state-machines-events-and-paths"]
deps-rfc: []
est-loc: 570
priority: null
pr: trails#11860
claim: "2026-12-25T19:02:57Z"
assignee: "state-machines-transitions"
blocked-by: null
closed-reason: null
---

## Context

The heart of the gem. Around callbacks nest by calling the next one, the save runs in the
middle, and a halt or an error rolls the state back.

RFC § 4 explains the two pieces of ambient state. `release` in `transition_claim.rb` puts the
previous owner back in `Fiber[OWNER_KEY]`; under `Fiber.fork` leaving the block does that, but
the claim itself must still be released in an `ensure`.

`TransitionCollection` subclasses `Array`.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/state-machines/v0.306.0/lib/state_machines/`:

- `transition.rb` (205 lines)
- `transition_collection.rb` (226 lines)
- `transition_claim.rb` (75 lines)

## Acceptance criteria

- [ ] The claim owner is set inside `Fiber.fork`, and the running-actions stack is forked per call. Both calls carry `@inventedArm fork — PERMANENT`.
- [ ] Callbacks, the action and the transaction are awaited in upstream's order.
- [ ] An error thrown after an `await` in the action still rolls the state back and releases the claim.
