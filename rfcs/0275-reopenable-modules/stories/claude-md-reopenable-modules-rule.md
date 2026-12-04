---
title: "CLAUDE.md: one reopenable-module rule replaces the per-module includer-list rulings"
status: in-progress
updated: 2026-12-04
rfc: "0275-reopenable-modules"
cluster: ruling
packages: ["scripts"]
deps:
  [
    form-helper-actiontext-reopen-uses-reopenable,
    text-helper-autolink-reopen-uses-reopenable,
    routing-url-for-uses-reopenable,
    route-set-named-routes-use-reopenable,
  ]
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11109
claim: "2026-12-04T18:24:17Z"
assignee: "ruby-compat-reopenable-module-mark"
blocked-by: null
---

## Context

CLAUDE.md, "A Ruby module is a JS object or a JS class": the `RoutesHelpers.with`
exception (2026-10-29) and its widenings (2026-11-10, 2026-11-17), and RFC 0266's
"Many includers: no list". RFC § Design 4.

## Acceptance criteria

- [ ] The dated per-module paragraphs are replaced by the one rule in RFC § Design 4, with the operator's ruling date, keeping one sentence for the route set's `clear!` removal and `supportsPath` remainder (RFC § Non-goals).
- [ ] RFC 0266's "fix the set before the include" stays for framework sites.
- [ ] "Many includers: no list" no longer names `Collector`'s Mime callback; it is marked reopenable.
- [ ] RFC 0266 question 1's one-owner write-through (2026-12-03) is folded into the rule: a one-owner module is marked reopenable too (operator, 2026-12-04), so CLAUDE.md names one mechanism.
- [ ] `docs/claude-md-decision-history.md` records the replaced rulings.

## Verification

From the trails repo:

```sh
grep -nE "2026-10-29|2026-11-10|2026-11-17" CLAUDE.md  # none in § "A Ruby module is a JS object or a JS class"
grep -rnwE "_includers|_appendIncluder|isIncludedMember" --include='*.ts' packages/*/lib | grep -vE "route-set.ts|routes-helpers.ts"  # 0 hits
```
