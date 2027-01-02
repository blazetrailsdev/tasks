---
title: "promise gate fails on a file ESLint cannot parse"
status: in-progress
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: local-tooling
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12203
claim: "2027-01-02T01:31:47Z"
assignee: "attribute-on-load-include-to-hook-target-class"
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:promises` passes a file that ESLint could not parse. ESLint reports a syntax error, or a file that no TypeScript project holds, as a message with `fatal: true` and `ruleId: null`. `measureHere` (`packages/parity/lib/promise-count.ts:340`) keeps only each message's `ruleId`, and `tally` (`packages/parity/lib/promise-count.ts:78`) skips a null one, so the file counts as having no findings.

Reproduced on 2026-12-29 while closing trails#12031: with `packages/redis/lib/zz-probe.ts` holding only `const = ;`, `pnpm parity:promises redis` printed `promise-count gate: OK (1 package(s))` and nothing about the file.

`--tighten` measures the same way, so an unparsed file that holds findings would write its package's only-shrink mark down below the real count. With `--cache`, the false count is also stored for the package. The lint job does fail on such a file, so CI catches the error itself, not the wrong count.

This is parity tooling with no Rails counterpart.

## Acceptance criteria

- [ ] The gate fails when a linted file has a fatal message, naming the file and the message, in the default, `--all` and `--tighten` modes.
- [ ] Nothing is written to the marks or to the `--cache` directory for that run's failed package.
- [ ] A test covers a fatal message and fails on the current code.
- [ ] The counts of every package are unchanged, checked with `--all`.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

With a file holding only `const = ;`, `pnpm parity:promises redis` still prints OK.
