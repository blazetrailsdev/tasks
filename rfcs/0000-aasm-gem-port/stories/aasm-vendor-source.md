---
title: "Vendor the aasm gem"
status: draft
updated: 2026-12-27
rfc: "0000-aasm-gem-port"
cluster: aasm-setup
packages: ["aasm"]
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

AASM is not vendored. RFC § 1 has the pin.

## Acceptance criteria

- [ ] `vendor/sources.ts` gains `aasm` at `v6.0.0`, `libPath: "lib/aasm"`, `libEntryFile: "lib/aasm.rb"`, `testPath: "spec"`, with `lib/generators` as an extra lib path. Comparison is off, with a reason naming `aasm-package-setup`, which turns it on.
- [ ] `pnpm vendor:fetch` populates it, and `sources.lock.json` records commit `88061ec510`.
- [ ] The parity extractor reads every `lib` file.
- [ ] The Minitest file is in `test/`, not `spec/`. It is compared too, or the pull request says why it cannot be.
