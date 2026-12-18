---
title: "Net::HTTP status classes are typed as HTTPResponse, collapsing instanceof narrowing"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat", "actionmailbox"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: typing"
---

## Context

`packages/ruby-compat/lib/net/protocol.ts:54-60` declares `Net.HTTPSuccess`, `Net.HTTPUnauthorized` and `Net.HTTPUnknownResponse` as `typeof HTTPResponse`. Because the types are identical, a Ruby `case response when Net::HTTPSuccess ... when Net::HTTPUnauthorized ... else` (`vendor/rails/v8.0.2/actionmailbox/lib/action_mailbox/relayer.rb:37-44`) narrows to `never` after the first `instanceof`. `packages/actionmailbox/lib/relayer.ts` `relay` works around this with `const response: { code: string } = await this.post(source)`, a structural annotation Rails has no counterpart for.

## Converged so far

Checked against trails `68bf2aeacf` on 2026-12-01.

- the status classes are real classes (ruby-compat/lib/net/http/responses.ts:27, :83) and actionmailbox/lib/relayer.ts:61-63 narrows with instanceof.
- the nominal brand was not checked.

## Acceptance criteria

- `Net` declares each status class as its own class type (`typeof HTTPSuccess`, `typeof HTTPUnauthorized`, …) from `net/http/responses.ts`. Each type is nominally distinct (e.g. a `declare readonly` brand per class), so `instanceof` narrowing leaves the `else` arm typed `HTTPResponse`.
- `Relayer#relay` drops the `{ code: string }` annotation and reads `response.code` off the narrowed `HTTPResponse`.
