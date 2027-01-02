---
title: "parity:test reads a describe title that is a bare for-of variable"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: test-comparison
packages: ["app-parity", "parity"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12231
claim: "2027-01-02T17:51:49Z"
assignee: "alias-ports-the-extractor-cannot-read-match-on-declare-alone"
blocked-by: null
closed-reason: null
---

## Context

`getSuiteTitle` in `packages/app-parity/lib/test-compare/extract-ts-core.ts:1149` does not resolve a `describe` title that is a bare loop variable, though `expandForOf` (`:775`) has bound its value. This shape loses its suite:

```ts
for (const [name, protocol] of [["SentinelTest", 3], ["RESP2SentinelTest", 2]] as const) {
  describe(name, () => { it("new client", ...) });
}
```

`parity:test --package redis-client` reported 48 wrong describes for it: `ts: redisclient > new client`, where Ruby has `redisclient > sentineltest > new client`. Writing the title as a template, ``describe(`${prefix}SentinelTest`, ...)``, resolved every one, and that is what `packages/redis-client/test/sentinel/sentinel.test.ts` now does.

## Acceptance criteria

- A `describe` whose title is an identifier bound by an expanded `for...of` is emitted under the bound string.
- An identifier with no static binding still gives the dynamic placeholder.
- An extractor test covers both, and the first fails on the current code.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

The story's own example, given to `extractTestsFromSource`, answers `<expr> > new client` twice. `getSuiteTitle` is now in `packages/app-parity/lib/test-compare/extract-ts-core.ts`.
