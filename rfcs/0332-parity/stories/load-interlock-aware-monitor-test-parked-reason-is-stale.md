---
title: "load_interlock_aware_monitor_test.rb's parked reason no longer holds"
status: closed
updated: 2026-12-28
rfc: "0332-parity"
cluster: null
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "Obsolete: checked at trails 296bd62ad9. The three cases the story lists are not in the vendored Rails v8.1.4.1 test file, which now has two deprecation tests. Both are ported and pass in packages/activesupport/test/concurrency/load-interlock-aware-monitor.test.ts, and no unported-tests entry names the file any more."
---

## Context

`scripts/parity/unported-files/activesupport.ts` parks
`concurrency/load_interlock_aware_monitor_test.rb` ("entering with no blocking", "entering with
blocking", "lock owned by thread") with the reason "JS is single-threaded and has no monitor to
contend for".

PR #8360 ported `ThreadLoadInterlockAwareMonitor` and `LoadInterlockAwareMonitorMixin`
(`vendor/rails/v8.0.2/activesupport/lib/active_support/concurrency/load_interlock_aware_monitor.rb:7-68`)
with `Thread`-owned exclusion, and ruby-compat has `Thread`, so that reason no longer holds for the
whole file. `vendor/rails/v8.0.2/activesupport/test/concurrency/load_interlock_aware_monitor_test.rb`
still leans on `ActiveSupport::Dependencies.interlock`, which is scoped out
(`scripts/parity/conventions.ts`, `dependencies/interlock.rb`).

## Acceptance criteria

- [ ] Each of the three cases is read against the Rails test and either ported (a case that only
      needs a second `Thread` contending for the monitor) or kept parked with a reason naming the
      `Dependencies.interlock` call it depends on.
- [ ] The unported-files row and its baseline row are narrowed or deleted to match.
