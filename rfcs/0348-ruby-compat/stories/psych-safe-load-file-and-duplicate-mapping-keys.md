---
title: "psych-safe-load-file-and-duplicate-mapping-keys"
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

`packages/ruby-compat/lib/psych.ts:449` ports `unsafeLoadFile` and `loadFile`, but not `safe_load_file` (`Psych.safe_load_file`, in the psych that ships with MRI 3.3.11).

`Psych.load("a: 1\na: 2\n")` throws `Map keys must be unique at line 2 column 1`. Psych does not check keys: `ruby -ryaml -e 'p YAML.load("a: 1\na: 2\n")'` prints `{"a"=>2}`.

## Acceptance criteria

- [ ] `Psych.safeLoadFile` is ported with Psych's keywords and defaults, and its upstream tests.
- [ ] The document above loads as `{ a: 2 }` through `load`, `safeLoad` and `unsafeLoad`.
