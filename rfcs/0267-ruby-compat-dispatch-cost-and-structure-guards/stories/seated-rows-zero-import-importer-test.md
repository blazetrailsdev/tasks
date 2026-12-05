---
title: "Test seatedRows' zero-import importer move and its no-importer throw"
status: in-progress
updated: 2026-12-05
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11152
claim: "2026-12-05T13:09:18Z"
assignee: "class-paths-seated-beside-each-class-remaining-packages"
blocked-by: null
closed-reason: null
---

## Context

trails#11130 added `seatedRows` to `packages/parity/lib/api-compare/class-paths.ts`. It moves a `ZERO_IMPORT_MODULES` row into the seat block of each module that imports that module as `import * as X`, and throws when none does. It reads `ROOT_DIR/packages/<dir>/lib` directly, so `packages/parity/test/api-compare/class-paths.test.ts` ("seat blocks") cannot reach it. That suite covers the sibling throw in `renderSeatBlock`, but not this one.

## Acceptance criteria

- `seatedRows` takes the source root (as `writeSeatBlocks` does) and the zero-import list as arguments.
- New tests in "seat blocks": a temp dir where a zero-import module's row moves to its namespace importer as `X.<tsName>` with `from` set, and a temp dir with no importer, where the call throws "has no namespace importer to seat it".
