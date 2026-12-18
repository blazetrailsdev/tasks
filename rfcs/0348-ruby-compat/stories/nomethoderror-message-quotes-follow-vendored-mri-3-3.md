---
title: "ruby-compat: NoMethodError / NameError messages quote the name as vendored MRI 3.3 does"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: 400-LOC message churn; worked around"
---

## Context

MRI 3.3.11 formats a missing method as ``undefined method `devise' for an
instance of Object`` (`vendor/ruby/v3.3.11/vm_eval.c:959`,
``rb_fstring_lit("undefined method `%1$s' for %3$s%4$s")``; checked on the
`ruby` 3.3.11 on PATH). ruby-compat writes the Ruby 3.4 spelling with two
straight quotes, `undefined method 'devise' for …`
(`packages/ruby-compat/lib/object.ts:1013`, `:1376`, `:1417`, `:1608`,
`:1798`; `array.ts:1336`, `:1368`; `delegate.ts:257`), and 56 `lib` files and
41 test files across the repo spell the message that way.

Surfaced by trails#11292: devise matches on the 3.3 text,
``e.message.include?("undefined method `devise'")``
(`vendor/devise/v5.0.4/lib/devise/rails/routes.rb:73`, ported verbatim at
`packages/devise/lib/trails/routes.ts`). That arm is unreachable in Ruby
(`NameError` is rescued first), but any ported gem that matches the message
text reads the vendored version's spelling.

## Acceptance criteria

- Decide the one spelling against the vendored MRI version
  (`vendor/ruby/v3.3.11`), and make ruby-compat's `NoMethodError` /
  `NameError` messages match `vm_eval.c:959` and `error.c`
  (`name_err_mesg_to_str`, `vendor/ruby/v3.3.11/error.c:2325-2390`) quote for
  quote.
- Hand-written messages in other packages and the tests asserting them follow.
- If the 3.4 spelling is a ruling, close this `PERMANENT:` with the ruling
  cited.
