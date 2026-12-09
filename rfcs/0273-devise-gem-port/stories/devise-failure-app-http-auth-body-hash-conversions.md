---
title: "devise: FailureApp#http_auth_body dispatches Hash#to_<format> as Rails does"
status: ready
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`Devise::FailureApp#http_auth_body`
(`vendor/devise/v5.0.4/lib/devise/failure_app.rb:207-217`) builds
`method = "to_#{request_format}"`, special-cases `to_xml`, and otherwise asks
`{}.respond_to?(method)` and calls `{ error: i18n_message }.send(method)`.
The port (`packages/devise/lib/failure-app.ts`, `httpAuthBody`) replaces the
`respond_to?` / `send` pair with a module-private `HASH_CONVERSIONS` table
holding only `to_json` and `to_yaml`, so any other `Hash#to_*` a Mime format
maps onto (`to_s`, `to_a`, `to_h`, `to_query`, `to_param`, ...) falls through
to the bare message where Rails answers the converted hash.

## Acceptance criteria

- `httpAuthBody` keeps Rails' shape: the `to_xml` arm, then a
  `respond_to?`-style check of the Hash conversion named by the format, then a
  call to it, with no hand-written table. Use ruby-compat's Hash conversions
  (or a dispatch ruby-compat already provides for `Hash#to_*`) per CLAUDE.md
  § "A dispatch by name is spelled directly".
- `HASH_CONVERSIONS` is deleted.
- A `.trails.test.ts` covers a registered format whose `to_*` is a Hash
  conversion other than json/yaml/xml.
