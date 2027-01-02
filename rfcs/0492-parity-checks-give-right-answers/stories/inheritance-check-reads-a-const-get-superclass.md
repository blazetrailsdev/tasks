---
title: "The inheritance check reads a constGet superclass"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: extraction-and-pairing
packages: ["parity", "ember-cli-trails"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`EmberCli::EmberController < ::ApplicationController`
(`vendor/ember-cli-rails/45cb1b89f00de6735934b0b2b3dd16e74e7f73c0/app/controller/ember_cli/ember_controller.rb:2`)
names a constant the host app defines, so
`packages/ember-cli-trails/lib/app/controller/ember-cli/ember-controller.ts:10` extends
`constGet(Object, "ApplicationController")`.

`extract-ts-api.ts` (`packages/parity/lib/api-compare/extract-ts-api.ts:6409`) records the raw
text of an `extends` expression that is not an identifier, so `parity:api` reports inheritance
for `ember-cli-trails` as 17/18 although the port is faithful. The extractor already pairs
`constGet(Object, name)` with `Object.const_get(name)` for calls (`extract-ts-api.ts:151`).

## Acceptance criteria

- The extractor records the literal constant name of `constGet(Object, "X")` in an `extends` clause, through a cast or parentheses, as the superclass.
- `parity:api` reports `ember-cli-trails` inheritance as 18/18, and a wrong literal there is reported as a mismatch.
- A computed name is still reported as unresolved, and an extractor test covers the three cases.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`pnpm parity:api --package ember-cli-trails --inheritance` reports 17/18.
