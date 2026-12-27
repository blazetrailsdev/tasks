---
title: "Duration#parts holds only the given parts, as Rails does"
status: draft
updated: 2026-12-27
rfc: "0299-activesupport"
cluster: packages
packages: ["activesupport"]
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

`Duration#parts` (`packages/activesupport/lib/duration.ts:130-140`) always has all seven keys, with zeros for the
parts that were not given. Rails keeps only the given parts, and drops zeros unless the whole duration is zero
(`activesupport/lib/active_support/duration.rb:226-229`, v8.1.4.1: `@parts.reject! { |k, v| v.zero? } unless value == 0`):

    5.minutes.parts                  # Rails: {:minutes=>5}
    (0.days + 0.seconds).parts       # Rails: {:days=>0, :seconds=>0}
    Duration.minutes(5).parts        // trails: { years: 0, months: 0, weeks: 0, days: 0, hours: 0, minutes: 5, seconds: 0 }

The class already tracks the right keys in `_partKeys`; only the public reader exposes the full record.
`duration-value-sparse-parts-and-build-decomposition` (done) covered the private side. Related:
`duration-serializer-writes-symbol-keyed-parts`, whose zero parts come from here. Found by fuzzing.

## Acceptance criteria

- [ ] `parts` holds what Rails' `parts` holds, in the order given, for a non-zero and a zero-total duration.
- [ ] Callers in trails that relied on the zeros are updated.
- [ ] A test pins the three cases above.
