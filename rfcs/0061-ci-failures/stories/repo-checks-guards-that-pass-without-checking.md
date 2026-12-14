---
title: "repo-checks-guards-that-pass-without-checking"
status: done
updated: 2026-12-14
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11415
claim: "2026-12-14T01:07:34Z"
assignee: "mariadb-schema-test-reads-test-db-in-a-shared-fork"
blocked-by: null
closed-reason: null
---

## Context

Two Repo Checks guards pass on CI without checking anything.

- `scripts/test-deps/yaml-optional-dependency.test.ts:155` returns when `packages/<pkg>/src/index.ts` is absent, and `:179-180` skips a package with no `src/`. Package sources moved to `lib/`, so no package is checked: "is not reachable from the %s root import" and "is imported for its values only by psych-adapter.ts" pass vacuously. The exemption at `:182` (`ruby-compat/psych-adapter.ts`) is keyed on the same layout.
- `packages/parity/test/unported-live-test.test.ts` returns when no Rails test tree is vendored, which is the case in the Repo Checks job (vitest logs "Test is missing assertions"). In a worktree with `vendor/` populated it fails on main at 691bb0d2dd with six offenders: "data encoding", "json gem dump by passing active support encoder", "json gem generate by passing active support encoder", "json gem pretty generate by passing active support encoder" and "to json works on io objects" (`packages/activesupport/test/json/encoding.test.ts:436-477`), and "parse is backwards compatible with the self validated metadata" (`packages/globalid/test/signed-global-id.test.ts:123`).

`canonical-zone-identifiers-guard-reads-the-pre-move-path` covers the same kind of fault in a third guard.

## Acceptance criteria

- `yaml-optional-dependency.test.ts` reads `lib/`, and fails if it finds no package to check.
- `unported-live-test.test.ts` runs in a CI job that has the Rails tests vendored, and fails there if it finds none.
- The six offenders are resolved: the entry is retired where the test is ported, or scoped or receipted where it is not.
