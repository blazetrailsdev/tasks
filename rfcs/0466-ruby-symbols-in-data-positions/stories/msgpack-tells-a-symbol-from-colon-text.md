---
title: "msgpack: a string that starts with a colon packs as a str"
status: in-progress
updated: 2026-12-28
rfc: "0466-ruby-symbols-in-data-positions"
cluster: serializers
packages: ["msgpack", "activesupport"]
deps: ["ruby-compat-core-answers-a-js-symbol"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#12000
claim: "2026-12-28T16:06:00Z"
assignee: "msgpack-tells-a-symbol-from-colon-text"
blocked-by: null
closed-reason: null
---

## Context

`Packer#write` (`packages/msgpack/lib/packer.ts:131`, and `:230`, `:542`, `:548`) takes the `T_SYMBOL` arm for
any `:`-prefixed string, by the operator's ruling of 2026-11-16. The gem tests the type
(`vendor/msgpack/v1.8.0/ext/msgpack/packer.c:171`). Callers that hold text must know to call `writeString`,
as ActiveSupport's `write_ipaddr` does for `"::1"`. ActiveSupport registers ext type 0 for Symbol
(`packages/activesupport/lib/message-pack/extensions.ts:74`), so cache entries and signed messages
are affected.

Related: `msgpack-parity-ext-symbol-and-bigint` (RFC 0195) needs a Symbol and a String of the same
characters to pack to different bytes. This story makes that possible.

## Acceptance criteria

- [ ] `write` packs every string as str and a JS symbol as `T_SYMBOL`, including through ext type 0 and `optimizedSymbolsParsing`.
- [ ] `writeSymbol` takes a JS symbol. The `writeString` workaround in `write_ipaddr` is removed if Rails' line is `write`.
- [ ] Unpacking ext type 0 answers a JS symbol.
- [ ] `packages/msgpack/CLAUDE.md`'s colon section has no remaining exception.
- [ ] Every `lib` caller that packs a colon-spelled Symbol is found and passes a JS symbol. The PR body lists them, and says what an app that does the same must change.
- [ ] A cache entry or signed message written before this change that holds ext type 0 still unpacks. The PR body says what a reader now gets, including for text the old code packed as a Symbol.
