---
title: "actionview/autolink: TextHelper reopen through reopenable"
status: in-progress
updated: 2026-12-04
rfc: "0275-reopenable-modules"
cluster: convergence
packages: ["actionview", "autolink"]
deps: [ruby-compat-define-method-writes-through-to-includers, autolink-extract-to-own-pr]
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11109
claim: "2026-12-04T18:24:17Z"
assignee: "ruby-compat-reopenable-module-mark"
blocked-by: null
---

## Context

`TextHelper._includers` and its `included` hook (`packages/actionview/lib/helpers/text-helper.ts:406-431`)
and autolink's write-through (`packages/autolink/lib/helpers.ts:205-225`),
from trails#11077; `vendor/rails_autolink/v1.1.8/lib/rails_autolink/helpers.rb:9-160`.

## Acceptance criteria

- [ ] `TextHelper` carries the reopenable mark; `_includers` and the hook are deleted.
- [ ] autolink defines each method with `rbModDefineMethod(TextHelper, …)`; the loop and its `methods` object are deleted.
- [ ] The 27 autolink tests pass unchanged.

## Verification

From the trails repo:

```sh
pnpm vitest run packages/autolink packages/actionview/test/template/text-helper.test.ts
grep -nE "_includers" packages/actionview/lib/helpers/text-helper.ts packages/autolink/lib/helpers.ts  # 0 hits
```
