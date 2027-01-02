---
title: "constructor-creates-no-promise reports a promise dropped in a synchronous callback"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: local-tooling
packages: ["parity", "redis"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/eslint/constructor-creates-no-promise.mjs` (RFC 0234) decides whether a call is in a constructor with `inConstructor`, which looks only at the nearest enclosing function. A call inside a callback that runs synchronously in the constructor is therefore not reported: `for (const x of xs) this.addNode(x)` is, and `xs.forEach((x) => this.addNode(x))` is not, though both drop the same promise. Ruby's `each` block ports naturally as the second form.

Found in trails#11443, `packages/redis/lib/distributed.ts`, `Distributed`'s constructor, which ports `node_configs.each { |node_config| add_node(node_config) }` (`vendor/redis/v6.1.1/lib/redis/distributed.rb:29`). `addNode` is typed `void | Promise<void>`. The first version of that PR wrote `this.addNode(nodeConfig) as void` inside the callback and lint passed; a reviewer caught it. The merged form raises when handed a promise (`if (this.addNode(nodeConfig) instanceof Promise) throw ...`), which CLAUDE.md, "Every promise has an owner", asks of an entry point that must stay synchronous.

## Acceptance criteria

- The rule reports a thenable call inside an inline function passed to a synchronous array iterator (`forEach`, `map` and the like) in a constructor. A callback that is only stored, or handed to a `Thread`, is still not reported.
- A call whose result is tested by `instanceof Promise` with a `throw` in that arm is accepted, so `Distributed`'s constructor stays clean without a disable comment.
- The rule's test covers both, and covers an `as void` cast inside the callback being reported.
- Every new report in the tree is converged; no `constructor` mark in `parity:promises` is raised.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

`inConstructor` still looks only at the nearest enclosing function.
