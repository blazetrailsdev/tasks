---
title: "compat-fuzz specs for Shellwords, StringScanner, Base64, CGI, URI and JSON helpers, converged"
status: done
updated: 2026-12-04
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: specs
packages: [ruby-compat]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#11092
claim: "2026-12-04T14:46:28Z"
assignee: "compat-fuzz-specs-stdlib-helpers"
blocked-by: null
closed-reason: null
---

## Context

ruby-compat ports several default-gem helpers that take and return plain
strings: `shellwords.ts`, `string-scanner.ts`, `base64.ts`, `cgi.ts`, the
`uri/` parsers, and `json.ts` generation. compat-fuzz runs Ruby with
`--disable-gems`, so the specs compare against the default-gem versions that
ship with 3.3.11.

## Acceptance criteria

- [ ] Specs for `Shellwords.split`/`escape`, `StringScanner` scanning, `Base64` encode/decode variants, `CGI.escape`/`unescape`/`escapeHTML`, URI parsing and `JSON.generate`.
- [ ] Each divergence is converged onto the default gem's source and pinned in a regression test.
- [ ] Every new spec matches on 2,000 cases at a fixed seed, apart from the RFC's JS-representation statuses and ratified `permanent` entries.

## Verification

```sh
pnpm compat:fuzz run <each new spec> --seed 5 --count 2000 --iterations 0
pnpm vitest run packages/ruby-compat/test/compat-fuzz-regressions.trails.test.ts
```
