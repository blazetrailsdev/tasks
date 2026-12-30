---
title: "URI.parse keeps an empty userinfo that Ruby drops"
status: in-progress
updated: 2026-12-30
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12064
claim: "2026-12-30T05:17:36Z"
assignee: "uri-parse-keeps-an-empty-userinfo"
blocked-by: null
closed-reason: null
---

## Context

`URI.parse("http://@example.com/").toString()` is `http://@example.com/` in
trails. Ruby 3.3.11 answers `http://example.com/`, with `user` and `userinfo`
`nil`. `URI::Generic#split_userinfo` (`vendor/ruby/v3.3.11/lib/uri/generic.rb:542-547`)
runs `"".split(':', 2)`, which is `[]`, so `user` is `nil`. The port's
`splitUserinfo` (`packages/ruby-compat/lib/uri/generic.ts:328-335`) answers `""`,
because `indexOf` finds no colon and the whole string becomes the user.

The msgpack parity rig (RFC 0195, trails#11972) reaches it through the public
API: a URI packs as its `to_s` (ext 13), so the packed bytes differ from the
gem's. `uri-to-s-drops-empty-userinfo` described the same bug and was closed on
2026-12-18 as "unreachable edge". This story carries the new evidence.

## Acceptance criteria

- [ ] `URI.parse("http://@example.com/")` has a `null` `user` and `userinfo`, and
      its `toString()` is `http://example.com/`.
- [ ] A ruby-compat test pins it, and fails before the fix.
- [ ] The boundary in `packages/msgpack/parity/boundaries.ts` with this story's id
      is deleted, with the `boundary` field of its corpus case.
