---
title: "date-route-rb-warning-through-warning-warn"
status: draft
updated: 2026-12-24
rfc: "0308-date"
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

# date: route rbWarning through ruby-compat's Warning.warn

## Context

`rbWarning` in `packages/date/lib/rb-warning.ts:13` writes with `console.warn`. MRI's `rb_warning` sends the message through `Warning.warn` (`vendor/ruby/v3.3.11/error.c:455-462`, by way of `rb_write_warning_str` at `:352-355`), so a module prepended to `Warning` sees it. trails#11822 adds that `Warning` object to `packages/ruby-compat/lib/kernel-warn.ts`; date's warnings bypass it.

The file also keeps its own `$VERBOSE` (`setRubyVerbose`, `getRubyVerbose`), separate from ruby-compat's `verbose` (`packages/ruby-compat/lib/verbose.ts`), which `warn` reads.

## Acceptance criteria

- [ ] `rbWarning` writes `warning: <message>\n` through `Warning.warn`, and a module prepended to `Warning` receives it.
- [ ] date reads ruby-compat's `$VERBOSE`, and `setRubyVerbose` / `getRubyVerbose` are gone.
- [ ] The strftime and date warning tests still pass.
