---
title: "responders: port the responders:install and responders_controller generators"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: responders
packages: ["responders", "trailties"]
deps: [responders-package-setup]
deps-rfc: []
est-loc: 220
priority: null
pr: trails#11361
claim: "2026-12-11T15:36:51Z"
assignee: "devise-generators"
blocked-by: null
closed-reason: null
---

## Context

`vendor/responders/v3.2.1/lib/generators/responders/install_generator.rb` (49) and
`lib/generators/rails/responders_controller_generator.rb` (25) plus
templates. Generator namespaces are kebab-case
(`responders:install`, `responders-controller`) per CLAUDE.md casing.

## Acceptance criteria

- Both generators ported onto trailties' generator base; templates ship as TS.
- A trails test runs each generator into a tmp app and asserts the files.
