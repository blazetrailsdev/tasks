---
title: "dead-port-gate-skips-class-methods-and-public-functions"
status: in-progress
updated: 2026-12-26
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11901
claim: "2026-12-26T19:58:33Z"
assignee: "dead-port-gate-skips-class-methods-and-public-functions"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:api:dead` (`packages/parity/lib/api-compare/lint-dead-ports.ts`, trails#11887) reports a ported body that nothing reaches. `detect-dead-rails-name-duplicate-shims` asked for "TS function/method" with zero call sites. The gate covers top-level functions only, and two groups are left out:

- **Class methods.** `factsOf` collects functions, not members. A method's call is `receiver.name()`, and the gate has no types, so a call on any receiver would have to count. Methods are also reached by computed names (`rbFSend`, callbacks, `delegate`, method names passed as strings), so "no call site" needs a rule for each before it is evidence.
- **Exported functions that Ruby makes public and that take no `this`.** `deadPorts` skips them because an application may be their only caller. `Module.mattr_accessor`-style API has no caller in the repository and is not dead.

Found in review of trails#11887 (finding 3).

## Acceptance criteria

- A method under a Rails name that Ruby makes private, whose name appears nowhere in any package's source as a property read, a string or a computed name, is counted under a new shape in `dead-port-mark.json`, only-shrink.
- The public exported functions without `this` that nothing names are listed by `--report` as advisory.
- The PR body has the count per package on `main` before any fix. Hits that do not fit the PR are filed per package.
- Tests cover a dead private method, one reached only through a string name, and one reached only from a subclass.
