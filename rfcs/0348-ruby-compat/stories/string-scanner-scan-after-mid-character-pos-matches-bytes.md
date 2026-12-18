---
title: "StringScanner: a scan after a mid-character pos= matches from the raw byte offset"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: edge with no caller"
---

## Context

`packages/ruby-compat/lib/string-scanner.ts` `set pos` (trails#11157) keeps a raw byte offset that can land inside a multibyte character, but the scanner indexes a UTF-16 JS string, so the next `scan` / `scanUntil` resumes at the next character boundary (`@inventedArm loop`, `@inventedArm if`). MRI scans bytes from the raw offset: `strscan_set_pos` (vendor/ruby/v3.3.11/ext/strscan/strscan.c:463-475) stores `i`, and `strscan_do_scan` (:605) matches from `S_PBEG(p) + p->curr`. In Ruby, `s = StringScanner.new("abcäd"); s.pos = 4; s.scan(/d/)` is `nil` and `pos` stays 4; trails answers `"d"`.

## Acceptance criteria

- A scan after a mid-character `pos=` matches as MRI does (the `"abcäd"` case answers `nil`, `pos` 4), e.g. by scanning a byte view (one char per byte, as CLAUDE.md "A String has no encoding tag either" sanctions for byte scans) while the scanner is unaligned.
- The `@inventedArm loop` / `@inventedArm if` receipts on `pos=`, `scan`, `scanUntil` and the `#unaligned` realign are removed.
- A test pins the Ruby result above.
