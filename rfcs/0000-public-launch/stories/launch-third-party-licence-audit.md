---
title: "Licences: audit everything trails ships that it did not write: data files, example-app vendored JS, and npm dependencies"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages: ["scripts", "mail", "tzinfo", "examples", "image-processing", "nokogiri"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 4 item 2. Beyond the ported packages, trails ships files and depends on code it did not write. Known on 2026-12-03:

- `packages/mail/lib/values/unicode_tables.dat` (Unicode data, under the Unicode licence)
- the tz data behind `tzinfo`
- mime-types-data
- marcel's Tika magic data (Apache-2.0)
- Campfire's `vendor/javascript`: `@rails--request.js`, `fix-webm-duration.js`, highlight.js (BSD-3-Clause)
- Writebook's vendored assets
- npm dependencies, including wasm-vips (libvips, LGPL-2.1) and libxml2-wasm

`vendor/` itself is gitignored, so upstream source is not redistributed.

## Acceptance criteria

- [ ] A checked-in inventory (`docs/third-party-licences.md`) lists every copied data file and example-app vendored file with its origin, licence and where its notice lives.
- [ ] A script lists each published package's production npm dependency tree with licences, run in CI, and fails on a licence not in an allowlist the owner approves (permissive licences, and LGPL only as an unmodified, separately loaded dependency).
- [ ] Every missing notice found is added.
- [ ] The inventory and the script output are attached to the lawyer review in Open question 5.
