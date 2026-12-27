---
title: "Vendor the state_machines gems"
status: claimed
updated: 2026-12-27
rfc: "0432-state-machines-gem-port"
cluster: state-machines-setup
packages: ["state-machines"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: "2026-12-27T04:38:31Z"
assignee: "state-machines-model-type-generator"
blocked-by: null
closed-reason: null
---

## Context

None of the gems is vendored. RFC § Motivation has each version and commit, and § 1 the
package each one maps to. The repositories are under `https://github.com/state-machines/`,
except `diagram`, which is `https://github.com/seuros/diagram-ruby`.
Two pins have no plain `v0.4.0` tag: the refs are `state_machines-diagram/v0.4.0` and
`diagram/v0.4.0`. If the slash does not work in a vendor path, pin those two by commit.

`ruby-graphviz` is GPL-2.0 and must not be vendored (RFC § 9).

## Acceptance criteria

- [ ] `vendor/sources.ts` gains the eight gems (the six, `state_machines-diagram` and `diagram`) at the pins in the RFC, with comparison off and a reason naming the story that turns it on.
- [ ] `pnpm vendor:fetch` populates them, and `sources.lock.json` records the commits in the RFC.
- [ ] The parity extractor reads every `lib` file of each gem. They use ruby 3.4 and 4.0 idioms such as the block parameter `it`.
- [ ] `ruby-graphviz` is not in `vendor/`.
