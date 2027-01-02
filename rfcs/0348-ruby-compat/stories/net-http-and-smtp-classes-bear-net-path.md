---
title: "net-http-and-smtp-classes-bear-net-path"
status: draft
updated: 2027-01-02
rfc: "0348-ruby-compat"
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

Ruby names every class under `Net` by its full path: `Net::HTTPOK.name` is
`"Net::HTTPOK"`. In trails `rbModName` reads the path `constSet` records, and
these classes are seated by plain assignment, so they answer the bare name
(`HTTPOK`):

- `packages/ruby-compat/lib/net/http.ts:990-992` (`Net.HTTP`, `HTTPHeaderSyntaxError`, `HTTPBadResponse`)
- `packages/ruby-compat/lib/net/http/responses.ts:496` onwards (`Net.HTTPResponse`, `Net.HTTPOK`, ...)
- `packages/ruby-compat/lib/net/http/exceptions.ts`, if it seats its classes the same way
- `packages/net-smtp/lib/smtp.ts:86` and `:856` (`Net.SMTPAuthenticationError`, `Net.SMTP`)

The classes of `packages/ruby-compat/lib/net/protocol.ts` already go through
`constSet`. Upstream: `vendor/ruby/v3.3.11/lib/net/http.rb:31`, `:722`.

## Acceptance criteria

- [ ] Each class above is seated with `constSet(Net, "<Name>", <Name>)`.
- [ ] `rbModName(Net.HTTPOK)` is `"Net::HTTPOK"` and `rbModName(Net.SMTP)` is `"Net::SMTP"`, each covered by a test that fails before the change.
