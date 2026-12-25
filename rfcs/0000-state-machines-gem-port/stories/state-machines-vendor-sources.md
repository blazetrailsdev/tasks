---
title: "Vendor the state_machines gems"
status: draft
updated: 2026-12-24
rfc: "0000-state-machines-gem-port"
cluster: state-machines-setup
packages: ["state-machines"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

None of the gems is vendored. RFC § Motivation has each version and commit, and § 1 the
package each one maps to. The repositories are under `https://github.com/state-machines/`.
The audit trail gem and the core have tags of the form `v4.1.0`.

`ruby-graphviz` is GPL-2.0 and must not be vendored (RFC § 9).

## Acceptance criteria

- [ ] `vendor/sources.ts` gains the seven gems (the six, and `state_machines-diagram`) at the pins in the RFC, with comparison off and a reason naming the story that turns it on.
- [ ] `pnpm vendor:fetch` populates them, and `sources.lock.json` records the commits in the RFC.
- [ ] The parity extractor reads every `lib` file of each gem. They use ruby 3.4 and 4.0 idioms such as the block parameter `it`.
- [ ] `ruby-graphviz` is not in `vendor/`.
