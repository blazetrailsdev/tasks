---
title: "call-args-naming-enroll-zero-row-units"
status: in-progress
updated: 2026-12-15
rfc: "0280-package-owned-parity-config"
cluster: null
packages:
  - "parity"
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11478
claim: "2026-12-15T16:50:12Z"
assignee: "call-args-naming-actionview-listen-enroll"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/lint-call-args.ts` (`NAMING_ENROLLED_PACKAGES`) holds the `naming` call-argument rows of every unit a package's `parity.config.ts` does not exempt from `callArgsNaming` (RFC 0280). Running `namingFindings` over a full `pnpm parity:api --calls` artifact at trails `3a5bca9e95` with every unit enrolled reports no rows for these 18 exempted units, so they only need the exemption deleted:

actionmailbox, actionpackversion (in `packages/actionpack`), autolink, geared-pagination, rails-html-sanitizer and loofah (in `packages/html-sanitizer`), image-processing, libxml-ruby, mini-mime, msgpack, mysql2, pg, rack-cors, rackup, rqrcode, stimulus-rails (in `packages/stimulus`), erubi (in `packages/tse-compiler`), vite-trails.

## Acceptance criteria

- No package config exempts one of these units from `callArgsNaming`.
- `pnpm parity:api:calls:args` is green; a row that appeared since is renamed to the Rails identifier, never re-exempted.
