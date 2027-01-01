---
title: "Vendor active_model_serializers, case_transform and jsonapi-renderer"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: setup
packages: ["active-model-serializers", "case-transform", "jsonapi-renderer"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

None of the three gems is vendored. RFC § 1 has the pins. `case_transform` has no tags, so it is
pinned by commit. Its `lib/` at that commit is byte-identical to the released 0.2 gem.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains the three sources, and `sources.lock.json` records commits `6934c8bd31`, `b957f9c933` and `9f2ab83965`.
- [ ] The `active_model_serializers` source covers all of `lib/` (`action_controller`, `active_model`, `active_model_serializers`, `generators`), and its tests.
- [ ] `pnpm vendor:fetch` populates all three, and the parity extractor reads every `lib` file.
- [ ] Comparison is off for each, with a reason naming the story that creates its package.
