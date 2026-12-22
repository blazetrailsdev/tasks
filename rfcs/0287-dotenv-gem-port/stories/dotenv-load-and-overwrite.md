---
title: "Port Dotenv.load, load!, overwrite, overwrite!, parse and update, with their specs"
status: in-progress
updated: 2026-12-21
rfc: "0287-dotenv-gem-port"
cluster: dotenv-core
packages: ["dotenv"]
deps: ["dotenv-environment", "dotenv-diff", "ruby-compat-env-update-and-replace"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11691
claim: "2026-12-21T22:04:32Z"
assignee: "dotenv-load-and-overwrite"
blocked-by: null
closed-reason: null
---

## Context

RFC §2–§4. The `Dotenv` module itself,
`vendor/dotenv/v3.2.0/lib/dotenv.rb:1-151`, less `save` / `restore` / `modify`
(`dotenv-save-restore-modify`), `require_keys`
(`dotenv-parse-require-keys-instrumenter-and-unicode-specs`) and the trailing
railtie `require` (`dotenv-load-entry-and-bundler-require-boot`).

- `extend self` (`:9`) and `attr_accessor :instrumenter` (`:15`).
- `load(*filenames, overwrite: false, ignore: true)` (`:18-24`): `parse` with
  a block that instruments `:load` with `env:` and calls `update`.
- `load!` (`:27-29`), `overwrite` (`:32-34`) aliased `overload` (`:35`),
  `overwrite!` (`:38-40`) aliased `overload!` (`:41`).
- `parse(*filenames, overwrite: false, ignore: true, &block)` (`:50-64`):
  defaults to `".env"`, reverses the list when overwriting, builds an
  `Environment` per `File.expand_path(filename)`, hands it to the block,
  rescues `Errno::ENOENT` and `Errno::EISDIR` unless `ignore` is false, and
  folds with `hash.merge! env || {}`.
- `update(env = {}, overwrite: false)` (`:98-116`): instruments `:update`,
  builds a `Diff` around `ENV.update(env.transform_keys(&:to_s))` whose
  conflict block is a four-arm `case overwrite` (`:warn`, `true`, `false`,
  else `ArgumentError` `"Invalid value for overwrite: #{overwrite.inspect}"`),
  and answers `diff.env`.
- Private `instrument(name, payload = {}, &block)` (`:142-148`).

Specs, `vendor/dotenv/v3.2.0/spec/dotenv_spec.rb`: the shared examples "load"
(`:8-59`: defaults to .env; expands the path; loads all files; returns hash of
loaded variables; does not return unchanged variables) and "overwrite"
(`:61-85`: respects the file importance order), and the describe blocks that
include them — `load` (`:87-140`: initializes the Environment with overwrite:
false; warns about not overwriting when requested; fails silently; does not
change ENV; fails silently with ignore: true (default); raises error with
ignore: false), `load!` (`:142-161`), `overwrite` (`:163-198`), `overwrite!`
(`:200-229`) and `update` (`:401-429`: sets new variables; does not overwrite
defined variables; with overwrite: true — sets new variables; overwrites
defined variables).

## Acceptance criteria

- [ ] `lib/dotenv.ts` holds `Dotenv` as a plain-object module with the methods
      above under their convention names (`loadBang`, `overwriteBang`,
      `overload`, `overloadBang`). `lib/dotenv.ts` is the package entry; there
      is no `lib/index.ts`.
- [ ] `load` and `parse` take `...filenames` then an options object, moved
      across at the top of the method whose Ruby signature does the split.
- [ ] `filenames.reverse if overwrite` and `raise unless ignore` are ported
      with Ruby truthiness; `overwrite` may be `"warn"`.
- [ ] `overwrite: "warn"` writes `Warning: dotenv not overwriting ENV["KEY"]`
      through ruby-compat's `warn`, keeps the old value, and never prints the
      value.
- [ ] An invalid `overwrite` raises `ArgumentError` with the Ruby message,
      rendered with `rbInspect`.
- [ ] `parse`'s rescue names both `Errno` classes and re-raises the original
      error when `ignore` is false.
- [ ] `File.expand_path` expands `~` (the "with a tilde path" examples).
- [ ] `instrument` calls the instrumenter's `instrument` with `"#{name}.dotenv"`, the payload and the block when one is set and the block alone otherwise.
- [ ] Every example listed above is ported to `test/dotenv-spec.test.ts`. The
      shared examples are credited once per including block; if `parity:test`
      does not expand `it_behaves_like` for this file, the fix goes to
      test-compare (the useragent RFC's
      `test-compare-ruby-collects-shared-examples-for` is the prior art), not
      to the test names.
- [ ] Each test restores `ENV` and the working directory it changed
      (`spec_helper.rb` requires `dotenv/autorestore`; until
      `dotenv-autorestore` lands, the test file does it with `Dotenv`-free
      setup code).

## Verification

```sh
pnpm vitest run packages/dotenv/test/dotenv-spec.test.ts
pnpm parity:changed
```
