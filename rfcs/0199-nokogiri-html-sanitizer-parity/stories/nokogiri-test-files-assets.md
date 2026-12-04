---
title: "nokogiri-test-files-assets"
status: in-progress
updated: 2026-12-04
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: 7
pr: trails#11090
claim: "2026-12-04T13:16:28Z"
assignee: "nokogiri-html5-serialize-encoding"
blocked-by: null
closed-reason: null
---

## Context

nokogiri's test helper reads `HTML_FILE` (`vendor/nokogiri/v1.19.7/test/helper.rb:64`, `test/files/tlm.html`, 851 lines). The Unit Tests CI job has no `vendor/nokogiri`, and trails' `packages/nokogiri/test` carries no copy, so the HTML5 `Document` / `DocumentFragment` subclassing `.parse` / `.new` tests (`test/html5/test_api.rb:362-470`) are parked under `BLOCKED: nokogiri-test-files-assets` in `packages/nokogiri/test/html5/test-api.test.ts`.

## Acceptance criteria

- [ ] `HTML_FILE` resolves in CI (a fixture under `packages/nokogiri/test/files/`, or the Unit Tests job fetches the nokogiri vendor source as it does `mime-types-data`).
- [ ] The ten skipped subclassing tests run.
