---
title: "fugit-nat-cap-and-cron-trunc-count-characters"
status: draft
updated: 2026-12-14
rfc: "0312-fugit"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

fugit measures and cuts input strings with `String#length` and `s[0, n]`, which count characters. The port uses JS `.length` / `.slice`, which count UTF-16 units, so a character outside the BMP counts twice and can be cut in half. trails#11422 fixed this in `parseMax`; two older bodies still have it:

- `packages/fugit/lib/nat.ts:47` (`Nat.parse`) against `vendor/fugit/v1.12.1/lib/fugit/nat.rb:22-26`. `Nat.do_parse("😀" * 200)` is under the 256 cap in Ruby and raises `could not parse a nat ...`; the port measures 400 and raises `input too long for a nat string, 400 > 256`.
- `packages/fugit/lib/cron.ts:127` (`Cron.trunc`) against `vendor/fugit/v1.12.1/lib/fugit/cron.rb:62-71`. `Cron.do_parse("😀" * 20)` quotes all 20 characters in Ruby; the port measures 40, cuts at unit 28 and appends `... len 40`.

The Ruby results above were run on fugit 1.12.1 under MRI 3.3.11; the port's are read from the code.

## Acceptance criteria

- [ ] `Nat.parse` measures characters, and both the cap and the number in its message match Ruby.
- [ ] `Cron.trunc` measures and cuts by character, in its String arm and its `inspect` arm.
- [ ] Tests in `packages/fugit/test/fugit.trails.test.ts` cover both inputs above and fail on the old code.
