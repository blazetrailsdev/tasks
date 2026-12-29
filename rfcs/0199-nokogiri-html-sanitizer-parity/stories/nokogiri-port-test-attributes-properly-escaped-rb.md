---
title: "nokogiri: port html4/test_attributes_properly_escaped.rb"
status: draft
updated: 2026-12-29
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`vendor/nokogiri/v1.19.7/test/html4/test_attributes_properly_escaped.rb` (3 tests, `:8`, `:18`, `:33`) has no port. `packages/nokogiri/parity.config.ts:55` lists it in `unportedFiles` as `NOT_YET_PORTED`. It covers how the HTML4 serializer escapes attributes: `&{...}` script macros and `<!--` server-side includes.

trails#12024 made that serializer write attributes as libxml2 2.13.9 does (`packages/libxml2-wasm/wasm/patches/0001-Serialize-HTML-attributes-as-libxml2-2.13.patch`), so the tests should pass now. That was not run. Under `uses_libxml?(">= 2.11.0")` the `href` test expects `!--"&gt;&lt;test&gt;` (`:26`).

Each test starts with `skip_unless_libxml2_patch` (`vendor/nokogiri/v1.19.7/test/helper.rb:84`) for nokogiri's own `0001-Remove-script-macro-support.patch` or `0002-Update-entities-to-remove-handling-of-ssi.patch`. `Nokogiri.LIBXML2_PATCHES` does not list those: libxml2 2.15.1 no longer has the code they remove. A literal port of the guard would therefore skip all three tests, though the behavior they check is present.

## Acceptance criteria

- [ ] `packages/nokogiri/test/html4/test-attributes-properly-escaped.test.ts` ports the 3 tests by name, and all 3 run.
- [ ] The guard does not hide them, and `LIBXML2_PATCHES` does not claim a patch that `packages/libxml2-wasm/wasm/patches/` does not hold.
- [ ] The file leaves `unportedFiles` in `packages/nokogiri/parity.config.ts`.
