---
title: "Vitest: move dalli, mini-magick, tzinfo and pg into the runtime project"
status: in-progress
updated: 2026-12-17
rfc: "0384-agent-dev-loop"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11518
claim: "2026-12-17T01:11:01Z"
assignee: "claude-md-citation-guard-covers-bare-section-and-json"
blocked-by: null
closed-reason: null
---

## Context

trails#11509 added the `runtime` vitest project (`vitest.config.ts`, `RUNTIME_PACKAGES`). It holds ruby-compat and 26 packages whose tests need none of the `other` setups (activesupport autorun, the arel engine, actionview compile-template, nokogiri, mail).

Four packages also have no dependency on those setups' packages, yet stayed in `other`:

- dalli, mini-magick and tzinfo pass in `other` but fail in `runtime`. Each relies on state that a heavy setup seats as a side effect, with no import that names it.
  - Failing files: `packages/dalli/test/client.trails.test.ts`, `packages/dalli/test/test-servers-arg-normalizer.test.ts`, `packages/mini-magick/test/shell.test.ts`, `packages/tzinfo/test/timestamp.test.ts`.
- pg was not checked. Its tests need a Postgres, and the local run had none.

ruby-compat's `include.test.ts` and `logger.trails.test.ts` stay in `other` too (`RUBY_COMPAT_IN_OTHER`). The first asserts Date's activesupport ancestry; the second needs `Date#strftime`, which `@blazetrails/date` seats.

## Acceptance criteria

- [ ] For each failing file, the missing state is named, and the test imports what it needs explicitly. Otherwise the file stays in `other`, with the reason in `vitest.config.ts`.
- [ ] dalli, mini-magick and tzinfo move to `RUNTIME_PACKAGES` once their tests pass there.
- [ ] pg's tests are run in `runtime` against a Postgres (CI's PG lane, or a local compose stack), and pg moves if they pass.
- [ ] `pnpm guards` passes.
