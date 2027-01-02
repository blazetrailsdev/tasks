---
title: "Writebook vips AVIF/HEIC loader tests have no heif loader"
status: in-progress
updated: 2027-01-02
rfc: "0489-package-rfc-tail"
cluster: null
packages: ["image-processing"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12212
claim: "2027-01-02T11:12:04Z"
assignee: "pagy-console-test-asserts-strict-module-lt"
blocked-by: null
closed-reason: null
---

## Context

`vendor/writebook/v1.2.9/test/lib/vips_loader_policy_test.rb:38-44` ("loads AVIF", "loads HEIC") expects `VipsForeignLoadHeifFile`. The wasm-vips build that trails uses has no heif loader. Probing `Image.newFromFile` with the test's `FTYP_AVIF` bytes returns no loader (checked while working on trails#10907). `examples/electron-writebook/test/lib/vips-loader-policy.test.ts:91-94` parks both tests as `it.skip` with a plain comment, not a `PERMANENT-SKIP:`.

## Acceptance criteria

- Converge both tests: run them against a heif-capable decoder, either a wasm-vips build with libheif or the image-processing backend that has one.
- Otherwise, get an operator ruling for this runtime limit, add it to CLAUDE.md "Runtime facts Node does not expose", and change both skips to `PERMANENT-SKIP:` lines that cite it.
