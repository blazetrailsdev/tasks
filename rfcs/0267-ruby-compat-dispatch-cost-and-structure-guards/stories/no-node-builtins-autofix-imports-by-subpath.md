---
title: "no-node-builtins autofixes to a ruby-compat subpath, not the barrel"
status: in-progress
updated: 2026-12-01
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: guards
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#10987
claim: "2026-12-01T22:26:38Z"
assignee: "retire-the-rails-ledger-and-prune-v8-0-2"
blocked-by: null
closed-reason: null
---

## Context

`eslint/no-node-builtins.mjs` sets `importSource: "@blazetrails/ruby-compat"` at lines 35, 57 and 74, so its autofix writes `import { File } from "@blazetrails/ruby-compat"` (`eslint/no-node-builtins.test.mjs:10-12,21,27,33`). RFC 0192 moved the core packages off that barrel: the barrel loads 184 files in 238 ms where a subpath loads what it names.

## Acceptance criteria

- [ ] Each autofix writes the owning subpath (`@blazetrails/ruby-compat/file`, `/dir`, `/crypto-adapter`), read from `scripts/boot-graph/scc-map.json` or an equivalent table.
- [ ] The rule's tests assert the subpath form.
