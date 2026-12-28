---
title: "UploadedFile#initialize drops the encode!/force_encoding UTF-8 arm for filename and head"
status: blocked
updated: 2026-11-07
rfc: "0291-actionpack"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: "needs owner decision: making Rack::Multipart::Parser hand an ASCII-8BIT filename/head out as a Uint8Array (CLAUDE.md 'A String has no encoding tag either') reds ~20 rack multipart/multipart_parser tests that compare data[:filename] with a string literal (Ruby binary==UTF-8 for ASCII); decide how those assertions port before the UploadedFile encode/force_encoding arm can land"
closed-reason: null
---

## Context

Rails' `ActionDispatch::Http::UploadedFile#initialize`
(`vendor/rails/v8.1.4.1/actionpack/lib/action_dispatch/http/upload.rb`, `def initialize(hash)`)
dups `hash[:filename]` and `hash[:head]`, then `encode!(Encoding::UTF_8)` with a
`rescue EncodingError` → `force_encoding(Encoding::UTF_8)` arm. trails'
`packages/actionpack/lib/action-dispatch/http/upload.ts` constructor assigns
both verbatim, dropping the encode/rescue calls.

Effect: a multipart filename reaches `original_filename` as the binary
one-char-per-byte string Rack produces, so `ファイル%名.txt` reads as mojibake.
`multipart_params_parsing_test.rb:86` is dropped via an assertion receipt in
`packages/actionpack/parity/assertion-receipts.ts:182-189` (trails#8914).

## Acceptance criteria

- The constructor calls `encode(..., Encoding.UTF_8)` with an `EncodingError`
  rescue to `forceEncoding(..., Encoding.UTF_8)` for both filename and head, in
  Rails' order — which needs the Rack parser to hand the filename as bytes
  (a `Uint8Array` tagged ASCII-8BIT) so `encode` sees a binary receiver.
- The `:86` receipt row is deleted and the assertion is restored in
  `dispatch/request/multipart-params-parsing.test.ts`.
