---
title: "regexpEscape: fix stale RegExp.escape receipt and audit string-use sites for MRI's dash, hash and space escapes"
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
closed-reason: "triage 2026-12-18: receipt/audit hygiene"
---

## Context

`regexpEscape` (`packages/ruby-compat/lib/regexp.ts:17`) ports `Regexp.escape` (`rb_reg_quote`, `vendor/ruby/v3.3.11/re.c:4030`). It escapes only the JS metacharacter subset: MRI also escapes `-`, `#` and whitespace, which are invalid identity escapes in a `u`-flag JS pattern. So `regexpEscape(" x")` is `" x"` where Ruby gives `"\\ x"`, and `"-"` stays `"-"` where Ruby gives `"\\-"`. The JSDoc records this. The subset matches the same strings when used as a pattern.

Two things are now stale or unchecked (audit `ruby-compat-native-forms`, pass 2):

1. The `@noRailsEquivalent PERMANENT` receipt says "JS has no `RegExp.escape`". Node 24+ has one (the repo runs Node 26). It is not a drop-in replacement: it hex-escapes a leading alphanumeric and most punctuation (`"1abc"` → `"\\x31abc"`, `"="` → `"\\x3d"`), so its string output is not Ruby's either. The receipt's stated reason must be corrected.
2. The JSDoc argues equivalence only for pattern use. There are 173 call sites, and only 8 are `new RegExp(regexpEscape(x))`. Any site whose result is rendered, compared, or spliced into text a test asserts on (for example an error message or a generated source string) observes the missing escaped dash, hash and space.

## Acceptance criteria

- Correct the receipt prose on `regexpEscape` so it gives the real reason the port is not native `RegExp.escape` (different string output), with the MRI citation.
- Classify the 173 call sites into pattern use and string use. For each string-use site whose output Ruby would differ on, either converge (a full-MRI escape variant used only where no `u`-flag pattern is built) or file it under this RFC with the Rails `file:line`.
- Optionally switch the 8 `new RegExp(regexpEscape(x))` sites to `RegExp.escape` only if `parity:api:calls` still credits `Regexp.escape` there. Otherwise leave them.
