---
title: "string-scanner-pos-is-byte-offset"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11157
claim: "2026-12-05T12:24:21Z"
assignee: "live-include-module-sites-after-module-super-conversion"
blocked-by: null
closed-reason: null
---

## Context

compat-fuzz's `string-scanner-scan` spec (`pnpm compat:fuzz run string-scanner-scan --seed 5 --count 2000 --iterations 0`)
records 1,073 of 2,000 cases where `StringScanner#pos` differs: MRI's
`strscan_get_pos` (`vendor/ruby/v3.3.11/ext/strscan/strscan.c:423`) answers
the byte offset `p->curr`, and `packages/ruby-compat/lib/string-scanner.ts`
answers a UTF-16 index (`#curr`). Ruby's character offset is `charpos`
(`strscan.c:441`). Callers that slice the string by `pos` must move to
`charpos` (or to `byteslice`) as their Ruby source does:
`packages/chronic/lib/numerizer.ts:118-123`,
`packages/activesupport/lib/core-ext/tse/util.ts:117-122`, and the other
`new StringScanner` sites under `packages/*/lib`.

The spec carries a `CONVERGEABLE string-scanner-pos-is-byte-offset` receipt.

## Acceptance criteria

- [ ] `pos` / `pos=` answer and take UTF-8 byte offsets; `charpos` is ported.
- [ ] Every caller reads the offset its Ruby source reads.
- [ ] The receipt is removed and `string-scanner-scan` matches on 2,000 cases at seed 5.
