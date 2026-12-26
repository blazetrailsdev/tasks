---
title: "exception-full-message-for-a-shipped-caller"
status: draft
updated: 2026-12-26
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`exception-full-message` was closed on 2026-12-18 as new surface for an example only. A shipped port now calls it: RFC 0409's logger setup renders an error with `ex.full_message(highlight:)`, and carries its own copy of the string building.

`Exception#full_message` is `exc_full_message` in `vendor/ruby/v3.3.11/error.c`. ruby-compat has the pieces, `excBacktrace` and `excDetailedMessage` (`packages/ruby-compat/lib/exc-detailed-message.ts:104`), but not the method.

## Acceptance criteria

- [ ] `excFullMessage(ex, { highlight, order })` is ported from `exc_full_message`, `error_print` and `rb_error_write`, the cause chain included, with MRI's output checked by running Ruby.
- [ ] An unknown `order` or a non-boolean `highlight` raises MRI's `ArgumentError`.
