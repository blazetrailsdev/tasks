---
title: "encrypted-configuration-options-async-config-peek"
status: in-progress
updated: 2026-12-07
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11230
claim: "2026-12-07T16:52:55Z"
assignee: "encrypted-configuration-options-async-config-peek"
blocked-by: null
closed-reason: null
---

## Context

`ActiveSupport::EncryptedConfiguration#options` is `@options ||= deep_transform(config)` (`vendor/rails/v8.0.5.2/activesupport/lib/active_support/encrypted_configuration.rb:112-114`), and `config` reads the file (`:85-87`). In trails `config()` is async (the file read is async), while `options` stays a sync getter behind `delegateMissingTo.call(EncryptedConfiguration, "options", { allowNil: true })` (`packages/activesupport/lib/encrypted-configuration.ts:109-131`). So `options` reads the `@config` memo `this._config` and answers `null` until something awaited `config()`.

trails#11230 made the call-args gate pair `foo`→`_foo` only for a Ruby ivar, which surfaced this site. It now carries `@missingRailsName config — PERMANENT`. That makes it the only reason the `ivar-underscore` naming class (`packages/parity/lib/api-compare/naming-taxonomy.ts`) is still `permanent: true`. Now that `@foo` keeps its sigil, the class can only fire for a non-ivar `foo`→`_foo`, which CLAUDE.md § "A `?` or `_` in a name" 2(e) calls debt.

## Acceptance criteria

- An operator ruling on whether a sync reader over an async memoized method (this site) is a ratified peek, like § "Schema reflection peeks at a warm cache", or converges by making `options` and its delegated readers async.
- Per the ruling: either the site converges and the receipt is deleted, or a scoped permanent class like `awaited-load` cites the ruling.
- `ivar-underscore` becomes `permanent: false`, with its reason rewritten as non-ivar debt.
