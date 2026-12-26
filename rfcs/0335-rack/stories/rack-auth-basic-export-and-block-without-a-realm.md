---
title: "rack-auth-basic-export-and-block-without-a-realm"
status: draft
updated: 2026-12-26
rfc: "0335-rack"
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

`packages/rack/lib/index.ts` does not export `Auth`, and the package has no subpath for it, so an app cannot use `Rack::Auth::Basic`, which Ruby autoloads (`vendor/rack/v3.2.8/lib/rack.rb`).

`packages/rack/lib/auth/abstract/handler.ts:11-15` takes `(app, realm?, authenticator?)`. Ruby's is `initialize(app, realm = nil, &authenticator)`, so `use Rack::Auth::Basic do |user, password| … end` passes only the block. In TypeScript the function lands in `realm`, the authenticator defaults to `() => false`, and every request is refused. CLAUDE.md, "An optional positional before trailing options or a block", is the rule: a function and a String can be told apart, so the constructor moves it across.

## Acceptance criteria

- [ ] `Auth` is exported from the package root with `Basic` (and `AbstractHandler`, `AbstractRequest`) on it.
- [ ] `new Auth.Basic(app, (user, password) => …)` authenticates, and a nil realm stays nil as in Ruby.
- [ ] Building the handler with a realm and a function is unchanged.
