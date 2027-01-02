---
title: "The gem map covers timeout, cgi and the other default gems"
status: in-progress
updated: 2027-01-02
rfc: "0394-rails-app-migration-parity"
cluster: gem-porting
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12230
claim: "2027-01-02T19:39:38Z"
assignee: "gem-map-covers-timeout-and-cgi"
blocked-by: null
closed-reason: null
---

## Context

`trails-parity plan gems` lists `timeout` and `cgi` as gems with no port to work on. Both are
libraries of Ruby itself that also ship as gems. `uri`, `json` and `net-http` have an entry in
`packages/app-parity/lib/gem-not-needed.json`; these two have none.

ruby-compat exports `Timeout` (`packages/ruby-compat/lib/index.ts:612`). It has no `CGI`: the
common calls, `CGI.escape` and `CGI.unescape`, have a native form.

## Acceptance criteria

- [ ] `timeout` has an entry that names `@blazetrails/ruby-compat`.
- [ ] `cgi` has an entry whose reason names the native form of `escape`, `unescape` and
      `escapeHTML`, and says where it differs, such as a space that `CGI.escape` writes as `+`.
- [ ] Every other default gem of Ruby 3.3 that an app's `Gemfile.lock` can list is checked, and
      has an entry or a port, or is left out on purpose with the reason in the PR.
