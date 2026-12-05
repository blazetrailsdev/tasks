---
title: "nokogiri: seat LIBXML_* build constants from the extension load, not literals in version/info.ts"
status: in-progress
updated: 2026-12-05
rfc: "0199-nokogiri-html-sanitizer-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: 9
pr: trails#11139
claim: "2026-12-05T04:36:44Z"
assignee: "html4-sanitizer-serializes-nbsp-as-entity"
blocked-by: null
closed-reason: null
---

## Context

trails#10996 seats libxml2 build facts as literals in `packages/nokogiri/lib/version/info.ts`: `LIBXML_COMPILED_VERSION = "2.15.1"`, `LIBXML_LOADED_VERSION = "21501"`, `LIBXML2_PATCHES = []`, `LIBXML_ICONV_ENABLED` / `LIBXML_ZLIB_ENABLED` / `LIBXML_HTTP_ENABLED = false`, `PACKAGED_LIBRARIES` / `PRECOMPILED_LIBRARIES = true`. nokogiri seats these from C at extension load (`vendor/nokogiri/v1.19.7/ext/nokogiri/nokogiri.c`, `Init_nokogiri`: `LIBXML_COMPILED_VERSION` from `LIBXML_DOTTED_VERSION`, `LIBXML_LOADED_VERSION` from `xmlParserVersion`), and `lib/nokogiri/version/info.rb` only reads them.

Two gaps:

- The seats live in `version/info.ts`, not in the extension load (`packages/nokogiri/lib/extension.ts`), because the extension is awaited and `uses_libxml?` must answer before it. Rails-side, the constants belong to the extension.
- libxml2-wasm 0.7.1 exports no version (`xmlParserVersion` is in neither its typings nor the wasm exports), so `2.15.1` was read by hand from the libxml2 submodule pin. Nothing ties the literal to the installed npm version; a libxml2-wasm bump silently leaves it stale.

## Acceptance criteria

- [ ] The loaded version is read from the wasm at extension load if libxml2-wasm exposes it (request `xmlParserVersion` upstream; see `nokogiri-libxml2-wasm-export-missing-c-functions`), else a test fails when `libxml2-wasm`'s installed version differs from the one the seats were verified against.
- [ ] The constants are seated by the extension load as `Init_nokogiri` does, or the seat location in `version/info.ts` is ruled on by the operator.
