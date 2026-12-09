---
title: "Campfire: converge RichTextHelper's call-mismatch baseline row"
status: draft
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The campfire PR added a call-mismatch baseline row in `examples/campfire/parity/call-mismatches-exclude/rich-text-helper.json` for newly written code (`vendor/campfire/v1.5.13/app/helpers/rich_text_helper.rb`).

## Acceptance criteria

- `RichTextHelper` calls what upstream calls, with upstream's arguments, and the row is deleted.
