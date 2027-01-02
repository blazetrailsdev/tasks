---
title: "trails-tsc finds a renamed export without a regular expression that overflows"
status: in-progress
updated: 2027-01-02
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12222
claim: "2027-01-02T15:52:14Z"
assignee: "rfc-0472-finish-in-one-pr"
blocked-by: null
closed-reason: null
---

## Context

`usersOf` (`packages/activerecord-cli/lib/type-virtualization/module-links.ts:355`) builds `\bdefault\s[\s(]*(\w+\s+)*<name>` and tests it on the text of every linked source. The nested quantifier backtracks on a long run of words, and V8 stops with a stack overflow.

It reproduces from `packages/activerecord/dx-tests/virtualized`:

`node ../../../activerecord-cli/bin/trails-tsc.js --print-virtualized retyped-attributes.test-d.ts`

prints `trails-tsc: Invalid regular expression: /(?<![\w$])_plainExcept(?![\w$])\s+as\b|.../: Stack overflow` and exits 1. There the nearest `tsconfig.json` is the repository's own, so the sources are large. An app with a large source can meet it in a normal compile, since the same lookup runs there. It was not introduced by trails#12211, where it was found.

The fix finds a rename or a default export from the syntax tree, or with a pattern that does not backtrack. trails-tsc has no Rails counterpart.

## Acceptance criteria

- The command above prints the virtualized file.
- A test runs `usersOf`'s lookup over a source with a very long run of words and it neither throws nor slows with the length squared.
- A renamed export and a default export are still found.
