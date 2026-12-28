---
title: "body-pins --pin takes --reason"
status: draft
updated: 2026-10-01
rfc: "0332-parity"
cluster: null
packages: [scripts]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/body-pins.ts` `--pin <ruby-file>` records that a port was verified against
a Rails body. Its header (`:43-44`) says a verified pin carries a `reason`, but the CLI has no way to pass
one, so trails#8313 had to write each pin's `reason` by hand from a throwaway script that called `pinPairs`
(`:248`).

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `--pin <ruby-file>` takes `--package <pkg>` (`packages/parity/lib/api-compare/body-pins.ts:479,547-562`).

## Acceptance criteria

- [ ] `--reason <text>` sets `reason` on every pin the invocation writes or re-pins; a re-pin without it keeps the prior reason.
- [ ] A `pinPairs` unit test covers it, and the header usage block documents the flag.
