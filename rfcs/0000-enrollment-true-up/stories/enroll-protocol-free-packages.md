---
title: "Packages with no protocol rows join both protocol enrollments; nokogiri's stale toHash tags go"
status: ready
updated: 2026-12-06
rfc: "0000-enrollment-true-up"
cluster: protocol
packages:
  - "nokogiri"
  - "parity"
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

In the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`, measured at trails `9265476771`), adding these 43 packages to `enrollment.protocolDefinition` and `enrollment.protocolCall` (`parity.config.ts`; `packages/parity/lib/conventions.ts:683-701`) adds no missing member and no call mismatch, and credits about 60 methods: actionpackversion, actioncable, activejob, actionmailer, activestorage, actionmailbox, actiontext, rack-cors, rack-proxy, rack-cache, rackup, msgpack, marcel, builder, mini-magick, image-processing, rake, zeitwerk, date, rails-dom-testing, rails-html-sanitizer, loofah, crass, autolink, erubi, solid-cache, solid-queue, solid-cable, raabro, et-orbi, chronic, mini-mime, net-smtp, listen, turbo-rails, stimulus-rails, vite-assets, vite-trails, rqrcode-core, rqrcode, web-push, jbuilder, geared-pagination.

The same run reports six stale `@missingRailsCall` tags on `packages/nokogiri/lib/version/info.ts` `toHash` (`dirname`, `exist?`, `expand_path`, `join`, `local`, `shellescape`): the calls are no longer flagged once the protocol enrollments widen.

## Acceptance criteria

- The 43 packages above are in both protocol enrollment lists.
- The six stale tags on nokogiri's `toHash` are deleted (`pnpm parity:api:build --package nokogiri` drops them).
- `pnpm parity:api:calls` is green and every listed package scores no new missing method in `pnpm parity:api`.
