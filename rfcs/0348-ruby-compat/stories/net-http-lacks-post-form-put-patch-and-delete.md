---
title: "Net::HTTP has post, post_form, put, patch and delete"
status: draft
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/ruby-compat/lib/net/http.ts` has `Net::HTTP.get`, `#get`, `#head` and `#post`, and lacks these methods of
`vendor/ruby/v3.3.11/lib/net/http.rb`: `HTTP.post` (:855), `HTTP.post_form` (:882), `#patch` (:2001),
`#put` (:2015) and `#delete` (:2097). `packages/app-parity/lib/gem-not-needed.json` tells the owner of an app that this is missing. Found while writing that row in trails#12080.

## Acceptance criteria

- [ ] The five methods are ported line by line, over the request classes and `send_entity` as Ruby has them.
- [ ] The `net-http` row of `gem-not-needed.json` no longer names them.
