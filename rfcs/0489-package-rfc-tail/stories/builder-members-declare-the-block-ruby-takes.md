---
title: "builder-members-declare-the-block-ruby-takes"
status: in-progress
updated: 2027-01-01
rfc: "0489-package-rfc-tail"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12189
claim: "2027-01-01T21:21:51Z"
assignee: "actionmailbox-controller-tests-run-integration-test-callbacks"
blocked-by: null
closed-reason: null
---

## Context

`include()` calls imported from `@blazetrails/ruby-compat` are recorded since `include-and-extend-from-ruby-compat-are-recorded`, so the block comparison now reaches these mixins. `block-param-mismatches.json` gained 2 rows for `image-processing`. The blocks gate does not hold the package, so nothing fails.

- `packages/image-processing/lib/builder.ts`, `ImageProcessing::Builder`: `method_missing` (`vendor/image_processing/v1.14.0/lib/image_processing/chainable.rb:86`) and `operation` (`:49`) take `&block`, and the port's members declare no function-typed parameter.

## Acceptance criteria

- [ ] Each member's signature admits the block Ruby takes, and the rows leave `block-param-mismatches.json`.
