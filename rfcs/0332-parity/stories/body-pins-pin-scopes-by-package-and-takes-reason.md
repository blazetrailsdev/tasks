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

`packages/parity/lib/api-compare/body-pins.ts` `--pin <ruby-file>` hands `pinPairs` a `{ rubyFile }` selector
(`body-pins.ts:206-230`, CLI at `:294-300`), and `pinPairs` matches `r.rubyFile !== select.rubyFile`
with no package test. `rubyFile` is package-relative, so a name shared by two gems selects both:
`--pin validations.rb`, `--pin errors.rb`, `--pin attributes.rb` and `--pin attribute_methods.rb`
each pin the activemodel pairs AND the activerecord pairs of the same file name.

A pin records that a port was verified against a Rails body, so this pins pairs nobody verified.
trails#8313 hit it pinning activemodel's 20 value-protocol pairs and had to call `pinPairs` from a
throwaway script scoped to one package. The same script also had to write each pin's `reason` by
hand, because the CLI has no way to pass one — the header (`body-pins.ts:43-44`) says a verified pin
carries a `reason`, and the three `*-verify-and-pin-*` stories each require one.
`activerecord-verify-and-pin-protocol-bodies` (RFC 0174) is next and will meet both.

## Converged so far

Checked against trails `296bd62ad9` on 2026-12-28.

- `--pin <ruby-file>` takes `--package <pkg>` (`packages/parity/lib/api-compare/body-pins.ts:479,547-562`).

## Acceptance criteria

- [ ] `--reason <text>` sets `reason` on every pin the invocation writes or re-pins; a re-pin without it keeps the prior reason.
- [ ] A `pinPairs` unit test covers it, and the header usage block documents the flag.
