---
title: "ruby-compat ports Exception#full_message"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new surface for an example only"
---

## Context

Ruby's `Exception#full_message` is `exc_full_message` (`vendor/ruby/v3.3.11/error.c:3305`). ruby-compat has none, so `examples/twelve-dollar-server` reads `exception.stack` where the submission calls `exception.full_message`.

## Acceptance criteria

- ruby-compat ports `full_message` with `highlight:` and `order:`, citing MRI.
- The example calls it in place of `exception.stack`.
