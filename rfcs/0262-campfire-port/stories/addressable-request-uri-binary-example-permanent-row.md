---
title: "addressable-request-uri-binary-example-permanent-row"
status: in-progress
updated: 2026-12-11
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11347
claim: "2026-12-11T13:12:32Z"
assignee: "action-text-content-load-hook-fires-at-first-reference"
blocked-by: null
closed-reason: null
---

## Context

`packages/addressable/parity.config.ts` keeps the `#request_uri` example "keeps bytes that aren't valid UTF-8" (`vendor/addressable/addressable-2.10.0/spec/addressable/uri_spec.rb:2711-2715`) in `UNPORTED_URI_SPEC_EXAMPLES`, whose rows carry the reason "not called by trails". trails#11290 ported `request_uri`, so that reason is no longer true. The example parses a `.b` String and asserts `request_uri.encoding == Encoding::BINARY`, which has no JS form (CLAUDE.md § "A String has no encoding tag either").

## Acceptance criteria

- The row moves to an `unportedFiles` entry for `uri_spec.rb` with a `PERMANENT:` reason citing that section, as the `unicode_normalization_spec.rb` row in the same file does, or its byte arm is ported on a `Uint8Array` if `URI.parse` takes one.
