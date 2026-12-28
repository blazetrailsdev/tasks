---
title: "Readiness reads it as a block parameter on the Prism that Ruby 3.3 ships"
status: in-progress
updated: 2026-12-28
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: trails#11987
claim: "2026-12-28T14:54:21Z"
assignee: "app-migration-owner-status-follows-ancestors-in-other-files"
blocked-by: null
closed-reason: null
---

## Context

Left over from trails#11913. `trails-parity --readiness` gives different counts for one app on different Rubies. The Prism 0.19 that Ruby 3.3 ships parses `it` in a block with no parameters as a call; later versions parse it as `Prism::ItLocalVariableReadNode`.

`packages/app-parity/lib/extract-rails-calls.rb` (`CallVisitor#visit_call_node`, `#core?`) then records a call to `it` on self, which `packages/app-parity/lib/readiness.ts` counts as an unknown method. On Campfire v1.5.13 that is 33 more unknown methods in the tests level (1714 against 1681 with Prism 1.9). `[1].map { it.foo }` shows it: run the script with `ruby --disable-gems` to get Prism 0.19. The README of the package says stock Ruby 3.3 is enough.

A call named `it` with no receiver, no arguments and no block, inside a block that has no parameters, is the block parameter. RSpec's `it "..." do` has arguments or a block, and must stay a call.

## Acceptance criteria

- The readiness counts of Campfire are the same with Prism 0.19 and with the newest `prism` gem.
- `it` as a block parameter is an unresolved receiver, not an unknown method, on both.
- A test in `packages/app-parity/test/cli.test.ts` covers it, and fails on Prism 0.19 without the change.
