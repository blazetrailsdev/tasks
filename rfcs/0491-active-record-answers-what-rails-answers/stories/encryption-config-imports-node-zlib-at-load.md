---
title: "Active Record loads without importing Node's zlib"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: application-surface
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`packages/activerecord/lib/encryption/config.ts:2` imports `deflateSync, inflateSync` from `zlib` at module top, and `Base` reaches this module whether or not encryption is used, so every non-Node bundle needs `zlib` resolved.

Found building `examples/react-native-notes` (trails#10425), which works around it in the example; see its README row 2.

## Acceptance criteria

- `encryption/config.ts` compresses through ruby-compat's `zlib-adapter` (as the rest of the tree does), with no top-level Node built-in import.
- Bundling `Base` for a non-Node target resolves no `zlib`.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

The import is still at `encryption/config.ts:2`.
