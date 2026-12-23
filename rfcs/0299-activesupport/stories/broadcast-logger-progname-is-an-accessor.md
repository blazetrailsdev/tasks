---
title: "broadcast-logger-progname-is-an-accessor"
status: draft
updated: 2026-12-23
rfc: "0299-activesupport"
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

`attr_accessor :progname` in Ruby is a plain field in trails
(`packages/activesupport/lib/broadcast-logger.ts:14`, against
`vendor/rails/v8.1.4.1/activesupport/lib/active_support/broadcast_logger.rb:79`).
`rbObjRespondTo` answers a writer (`progname=`) only for a JS accessor or a
`setX()` method, so `rbObjRespondTo(broadcast, "progname=")` is false where Ruby
answers true.

Code that asks first then skips the write silently.
`Auth::Sanitizer::SanitizedLogger#progname=`
(`vendor/auth-sanitizer/v0.2.7/lib/auth/sanitizer/sanitized_logger.rb:155`,
`packages/oauth2/lib/auth-sanitizer/sanitized-logger.ts`) does this when it
wraps a `BroadcastLogger`, which is what `Trails.logger` can be.
trails#11747 made the same change to `Logger#progname` in ruby-compat.

## Acceptance criteria

- [ ] `BroadcastLogger#progname` is a `get` / `set` accessor pair, and `initializeCopy` still dups it.
- [ ] A test in `broadcast-logger.trails.test.ts` asserts `rbObjRespondTo(logger, "progname=")` is true, and fails without the change.
