---
title: "Vendor the solid_errors gem at v0.9.1"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-foundation
packages: ["solid-errors"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §1. Nothing of solid_errors is vendored: `vendor/sources.ts` has no
`solid_errors` entry and there is no `vendor/solid_errors/`. `v0.9.1` is the
latest release tag of `https://github.com/fractaledmind/solid_errors` (checked
with `git tag --sort=-v:refname` on 2026-12-09; it resolves to
`749c8939f4923f5b18265418f6f23d67026493b2`).

The repository is one engine gem: `lib/solid_errors.rb` beside
`lib/solid_errors/` (four files), `lib/generators/solid_errors/install/`,
`app/{controllers,mailers,models}/solid_errors/`, `app/views/`,
`config/routes.rb`, `config/locales/en.yml`, and tests under `test/` with a
dummy app at `test/dummy/`. The neighbouring entries to copy are
`solid_cable` (`vendor/sources.ts:1178-1195`) and `devise`, which lists
`app/controllers` and `app/mailers` in `extraLibPaths`.

This story lands before `packages/solid-errors` exists, so the entry cannot
be compared yet.

## Acceptance criteria

- [ ] `vendor/sources.ts` has a `solid_errors` source: origin
      `https://github.com/fractaledmind/solid_errors.git`, `ref: "v0.9.1"`,
      with a comment naming this RFC as the pin's authority (the gem is not in
      `vendor/rails/v8.0.5.2/Gemfile.lock`), and one package `solid-errors`
      with `libPath: "lib/solid_errors"`, `libEntryFile: "lib/solid_errors.rb"`
      and `testPath: "test"`.
- [ ] `extraLibPaths` covers `app/models`, `app/controllers`, `app/mailers`
      and `lib/./generators`, spelled so the recorded paths match the layout
      RFC open question 3 settles on. If the question is still open when this
      story is claimed, use the recommended layout and say so in the PR body.
- [ ] `compareApi: false` and `compareTests: false`, each with its reason
      naming `solid-errors-package-scaffold-and-parity-enrollment` as the
      story that enrolls it.
- [ ] `vendor/sources.lock.json` records the SHA above, and
      `vendor/sources.test.ts` passes with its expected lists updated.
- [ ] `pnpm vendor:fetch` populates `vendor/solid_errors/v0.9.1/`, and the
      fetched tree holds `app/views/layouts/solid_errors/_style.html.erb`,
      `config/locales/en.yml` and `test/dummy/config/routes.rb`.
- [ ] The licensing register the `third-party-licensing` RFC keeps
      (`LICENSES.md`) names the gem, its MIT licence and its copyright line
      from `LICENSE.txt`.

## Verification

```sh
pnpm vitest run vendor/
```
