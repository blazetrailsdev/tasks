---
title: "Net::HTTPResponse header writes go through set_field, with the CR/LF check"
status: in-progress
updated: 2027-01-02
rfc: "0493-ruby-values-answer-as-mri-does"
cluster: process-and-network
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#12201
claim: "2027-01-02T01:51:47Z"
assignee: "big-decimal-rounds-an-integer-to-the-precision-argument"
blocked-by: null
closed-reason: null
---

## Context

In Ruby, `Net::HTTPGenericRequest` and `Net::HTTPResponse` both include
`Net::HTTPHeader`, so header writes go through one pair of private methods,
`set_field` and `append_field_value`
(`vendor/ruby/v3.3.11/lib/net/http/header.rb:270-296`), called by `[]=`
(`:240-246`) and `add_field` (`:261-268`). Both raise
`ArgumentError: header field value cannot include CR/LF`.

trails#12086 gave `HTTPRequest` that split
(`packages/ruby-compat/lib/net/http/request.ts`: `set`, `addField`, `setField`,
`appendFieldValue`). `HTTPResponse` still differs
(`packages/ruby-compat/lib/net/http/response.ts`):

- `set` (`:148`) stores the value with no CR/LF check, and does not delete the
  field when the value is nil.
- `addField` (`:175-178`) pushes the value with no CR/LF check, and takes no array.

`HTTPResponse` lacks the `setField` / `appendFieldValue` split. Two copies of the pair
would repeat what Ruby writes once, so first consider one shared `HTTPHeader`
module that both classes include (docs/porting/modules.md, "Module mixins").

## Acceptance criteria

- `HTTPResponse#set` and `#addField` go through `setField` / `appendFieldValue`,
  as in `header.rb:240-296`, shared with `HTTPRequest` if the mixin form allows it.
- `set` and `addField` on a response raise `ArgumentError` with Ruby's message for
  a value holding CR or LF, accept an array, and `set(key, null)` deletes the field.
- Tests cover those cases on a response and fail on the code before the change.
- `pnpm parity:changed --full` passes with no mark raised.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`response.set("x", "a\r\nb")` stores the value. Ruby raises "header field value cannot include CR/LF".
