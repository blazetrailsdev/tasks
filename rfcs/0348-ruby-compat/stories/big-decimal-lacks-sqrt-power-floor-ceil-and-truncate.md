---
title: "BigDecimal has sqrt, power, floor, ceil and truncate"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: ["app-parity", "ruby-compat"]
deps: []
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`BigDecimal` in `packages/ruby-compat/lib/big-decimal.ts` has `round` but none of these methods
(`vendor/ruby/v3.3.11/ext/bigdecimal/bigdecimal.c`): `sqrt` (:2414), `truncate` (:2544), `floor` (:2604),
`ceil` (:2651), `power` (:2997) and `**` (:4602). `floor` and `ceil` exist only as rounding modes.
`packages/app-parity/lib/gem-not-needed.json` tells the owner of an app that this is missing. Found while writing that row in trails#12080.

## Acceptance criteria

- [ ] The five methods and `**` are ported with MRI's arguments, return types (an Integer with no argument for
      `floor`, `ceil` and `truncate`) and errors, checked against Ruby 3.3.11.
- [ ] The `bigdecimal` row of `gem-not-needed.json` no longer names them.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`sqrt`, `power`, `floor`, `ceil` and `truncate` are all undefined on a `BigDecimal`.

Left out of the RFC "Ruby values answer as MRI does", which puts native JS, speed and a smaller ruby-compat first. It adds methods, and a search of `packages/*/lib` found no caller. Start it when one exists.
