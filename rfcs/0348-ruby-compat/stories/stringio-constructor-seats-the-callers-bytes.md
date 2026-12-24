---
title: "StringIO.new seats the caller's bytes, as strio_init does, instead of a copy"
status: draft
updated: 2026-12-24
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`strio_init` (`vendor/ruby/v3.3.11/ext/stringio/stringio.c:276`) seats the String it is given: `RB_OBJ_WRITE(self, &ptr->string, string)` (`stringio.c:303`), so `StringIO.new(s).string.equal?(s)` is `true` and a write changes `s`. The `StringIO` constructor in `packages/ruby-compat/lib/string-io.ts` copies a `Uint8Array` argument with `Uint8Array.from(string)`.

Run on ruby 3.3.11 and on trails after trails#11817, writing `"X"` at position 0 over the bytes `abc`:

- Ruby: the caller's String is `"Xbc"`, and `io.string.equal?(s)` is `true`.
- trails: the caller's bytes stay `abc`, and `io.string() === s` is `false`.

trails#11817 made `string()` answer the buffer itself and `write` change it in place, so the constructor is the remaining copy. A `Uint8Array` cannot be resized, so a write past the end and `truncate` still seat a new array; that limit is documented on `StringIO#string` and is not part of this story. A JS string is immutable, so the String arm is unchanged.

## Acceptance criteria

- `new StringIO(bytes)` seats `bytes` itself, as `stringio.c:303` does: `io.string()` is the array passed in, and an in-bounds `write` changes it.
- `new StringIO(bytes, "w")` leaves the caller's array untouched, since `rb_str_resize(string, 0)` (`stringio.c:301`) has no `Uint8Array` form.
- Every `new StringIO(<Uint8Array>)` call site in `packages/` is checked for a caller that relies on the copy, and converged to what its Ruby counterpart does.
- A test in `packages/ruby-compat/test/string-io.trails.test.ts` covers the shared buffer and fails on the current code.
