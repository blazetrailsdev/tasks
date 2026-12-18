---
title: "addressable-idna-version-and-remaining-specs"
status: draft
updated: 2026-12-18
rfc: "0300-addressable"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Still unported in `packages/addressable/parity.config.ts`: `/idna.rb` (`vendor/addressable/addressable-2.10.0/lib/addressable/idna.rb`, which picks native or pure; trails' `uri.ts` imports `./idna/pure.js` directly), `/version.rb`, the "when using the pure-Ruby implementation" to_unicode examples of `idna_spec.rb`, and the spec files `net_http_compat_spec.rb`, `normalize_path_spec.rb` (`URI.normalizePath` landed with addressable-uri-normalization), `security_spec.rb`, `uri_cache_spec.rb`, `version_spec.rb`, plus the linear-time examples of `unicode_normalization_spec.rb`.

## Acceptance criteria

- `lib/idna.ts` and `lib/version.ts` port their files; `uri.ts` reaches IDNA through `idna.ts`.
- Those spec files and examples are ported and removed from `parity.config.ts`, leaving only PERMANENT rows.
