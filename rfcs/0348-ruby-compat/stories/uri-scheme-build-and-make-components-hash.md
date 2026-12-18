---
title: "Port URI::Util.make_components_hash and the scheme classes' build / new2 / to_mailtext"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: new feature"
---

## Context

`URI::Util.make_components_hash` (`vendor/ruby/v3.3.11/lib/uri/common.rb:36-67`) is not ported. As a result none of the scheme classes' `build` methods are either: `URI::HTTP.build` (`lib/uri/http.rb:59`), `FTP.build` / `FTP.new2` (`lib/uri/ftp.rb:47,96`), `File.build` (`file.rb:53`), `MailTo.build` (`mailto.rb:85`), `WS.build` (`ws.rb:56`) and `LDAP.build` (`ldap.rb:74`). `MailTo#to_mailtext` / `to_rfc822text` (`mailto.rb:268-289`) is unported too. trails#11170 lists each in its class JSDoc. Because of this, MRI's `test_build`, `test_check_to`, `test_to_s` and `test_assemble` (`vendor/ruby/v3.3.11/test/uri/test_{ftp,mailto,ws,wss,file,ldap}.rb`) cannot be ported as written.

## Acceptance criteria

- [ ] `Util.makeComponentsHash(klass, arrayHash)` ported in `packages/ruby-compat/lib/uri/common.ts`.
- [ ] `build` ported on HTTP, FTP (plus `new2`), File, MailTo, WS and LDAP, each calling `super` into `Generic.build` as MRI does.
- [ ] `MailTo#toMailtext` ported, with `toRfc822text` as its alias.
- [ ] The MRI `test_build` / `test_check_to` / `test_to_s` / `test_assemble` bodies ported verbatim into `packages/ruby-compat/test/uri-schemes.trails.test.ts`.
