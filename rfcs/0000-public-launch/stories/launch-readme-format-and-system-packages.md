---
title: "READMEs from scratch: the format, data, driver and Ruby-runtime packages"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages:
  [
    "ruby-compat",
    "nokogiri",
    "pg",
    "sqlite3",
    "mysql2",
    "tzinfo",
    "mail",
    "msgpack",
    "addressable",
    "date",
  ]
deps: [launch-readme-template-and-root]
deps-rfc: []
est-loc: 0
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 4 item 1. Batch three of four. Packages: addressable, bcrypt, builder, chronic, chunky-png, date, did-you-mean, et-orbi, fugit, raabro, html-sanitizer, image-processing, jwt, libxml-ruby, mail, marcel, mini-magick, mini-mime, msgpack, mysql2, net-smtp, nokogiri, pg, rqrcode, rqrcode-core, sqlite3, tzinfo, ruby-compat.

## Acceptance criteria

- [ ] Each package has a README written from scratch on the template. The driver packages (`pg`, `mysql2`, `sqlite3`) state which JS engines back them; `ruby-compat` states that it is the MRI semantics layer, not a general utility library.
- [ ] Each example runs in CI.
- [ ] The readiness gate reports the README column green for all twenty-eight.
