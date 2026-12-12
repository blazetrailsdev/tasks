---
title: "Campfire: converge RichTextHelper's call-mismatch baseline row"
status: in-progress
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11378
claim: "2026-12-12T13:37:56Z"
assignee: "addressable-uri-idna-normalize-origin-and-equality"
blocked-by: null
closed-reason: null
---

## Context

The campfire PR added a call-mismatch baseline row in `examples/campfire/parity/call-mismatches-exclude/rich-text-helper.json` for newly written code (`vendor/campfire/v1.5.13/app/helpers/rich_text_helper.rb`).

## Acceptance criteria

- `RichTextHelper` calls what upstream calls, with upstream's arguments, and the row is deleted.
