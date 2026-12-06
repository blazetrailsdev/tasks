---
title: "Packages with no protocol rows join both protocol enrollments"
status: in-progress
updated: 2026-12-06
rfc: "0277-enrollment-true-up"
cluster: protocol
packages:
  - "parity"
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11183
claim: "2026-12-06T04:09:34Z"
assignee: "enroll-protocol-free-packages"
blocked-by: null
closed-reason: null
---

## Context

In the `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`, measured at trails `9265476771`), adding these 43 packages to `enrollment.protocolDefinition` and `enrollment.protocolCall` (`parity.config.ts`; `packages/parity/lib/conventions.ts:683-701`) adds no missing member and no call mismatch, and credits about 60 methods: actionpackversion, actioncable, activejob, actionmailer, activestorage, actionmailbox, actiontext, rack-cors, rack-proxy, rack-cache, rackup, msgpack, marcel, builder, mini-magick, image-processing, rake, zeitwerk, date, rails-dom-testing, rails-html-sanitizer, loofah, crass, autolink, erubi, solid-cache, solid-queue, solid-cable, raabro, et-orbi, chronic, mini-mime, net-smtp, listen, turbo-rails, stimulus-rails, vite-assets, vite-trails, rqrcode-core, rqrcode, web-push, jbuilder, geared-pagination.

With nokogiri also enrolled, the same run reports six stale `@missingRailsCall` tags on `packages/nokogiri/lib/version/info.ts` `toHash` (`dirname`, `exist?`, `expand_path`, `join`, `local`, `shellescape`): so they go stale only when nokogiri enrolls, and `protocol-nokogiri-dup-inspect-pretty-print` deletes them.

## Acceptance criteria

- The 43 packages above are in both protocol enrollment lists.
- `pnpm parity:api:calls` is green and every listed package scores no new missing method in `pnpm parity:api`.
