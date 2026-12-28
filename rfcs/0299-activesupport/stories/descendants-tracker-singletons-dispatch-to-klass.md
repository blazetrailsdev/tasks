---
title: "DescendantsTracker.subclasses/descendants dispatch to klass.subclasses as Rails does"
status: closed
updated: 2026-12-28
rfc: "0299-activesupport"
cluster: null
packages:
  - "activesupport"
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: "2026-11-20T21:54:35Z"
assignee: "converge-code-generator-encrypted-config-file-update-checker-calls"
blocked-by: null
closed-reason: "PERMANENT: Operator ruling 2026-12-28. Rails prepends ReloadedClassesFiltering onto Class (core_ext/class/subclasses.rb:23), so klass.subclasses works on every class. trails does not extend native prototypes (CLAUDE.md, 'Core extensions are not installed on native prototypes'), so DescendantsTracker.subclasses/descendants keep reading the registry in packages/activesupport/lib/descendants-tracker.ts. No receipt in the code names this story."
---

## Context

Rails' `DescendantsTracker.subclasses(klass)` is `klass.subclasses` and `DescendantsTracker.descendants(klass)` is `klass.descendants` (`activesupport/lib/active_support/descendants_tracker.rb:98-104`). Both dispatch to the class, and the class answers through `ReloadedClassesFiltering#subclasses` (`:59`) over native `Class#subclasses`.

trails#8034 moved `Base.subclasses` onto `ReloadedClassesFiltering` in `packages/activesupport/lib/descendants-tracker.ts`, where the getter reads the `_subclassMap` registry and applies `rejectBang`. The namespace singletons still read that registry directly: `DescendantsTracker.subclasses` is `rejectBang(_subclassMap.get(klass)…)` and `DescendantsTracker.descendants` recurses over it. So the lookup is written twice, and a class whose `subclasses` is overridden or mixed in is never consulted.

Callers: `packages/activesupport/lib/module-ext.ts` (`subclasses` / `descendants`) and `packages/activemodel/lib/attribute-registration.ts` (`resetDefaultAttributes`).

## Acceptance criteria

- `DescendantsTracker.subclasses(klass)` answers `klass.subclasses` and `DescendantsTracker.descendants(klass)` answers `klass.descendants`, matching descendants_tracker.rb:98-104. This needs `ReloadedClassesFiltering` (plus the `DescendantsTracker#descendants` module method, `:107-110`) reachable from every tracked class, the way core_ext/class/subclasses.rb:23 prepends it onto `Class`.
- The registry read lives only in `ReloadedClassesFiltering#subclasses`.
