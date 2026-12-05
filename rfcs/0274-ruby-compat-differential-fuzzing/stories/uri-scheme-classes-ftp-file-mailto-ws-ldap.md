---
title: "uri-scheme-classes-ftp-file-mailto-ws-ldap"
status: in-progress
updated: 2026-12-05
rfc: "0274-ruby-compat-differential-fuzzing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11170
claim: "2026-12-05T22:21:11Z"
assignee: "libm-sin-cos-match-glibc"
blocked-by: null
closed-reason: null
---

## Context

`uri.rb` (`vendor/ruby/v3.3.11/lib/uri.rb:91-101`) requires `uri/ftp`,
`uri/file`, `uri/mailto`, `uri/ws`, `uri/wss`, `uri/ldap` and `uri/ldaps`, so
`URI.parse("mailto:a@b.c")` answers a `URI::MailTo` and `URI.parse("ftp://x/y;type=a")`
a `URI::FTP` whose `path` is `"y"` and `port` 21. ruby-compat ports only
`URI::HTTP` and `URI::HTTPS` (`packages/ruby-compat/lib/uri.ts`), so those
schemes parse as `URI::Generic`. compat-fuzz's `uri-parse` spec records them
under a `CONVERGEABLE uri-scheme-classes-ftp-file-mailto-ws-ldap` receipt.

## Acceptance criteria

- [ ] `lib/uri/{ftp,file,mailto,ws,wss,ldap,ldaps}.ts` port the scheme classes and register them as `uri.rb` does.
- [ ] The receipt is removed and `uri-parse` matches on 2,000 cases at seed 5.
