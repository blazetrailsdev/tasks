---
title: "Port the solid-errors:install generator"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-install
packages: ["solid-errors", "trailties"]
deps: ["solid-errors-record-and-errors-schema"]
deps-rfc: []
est-loc: 340
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §11.

- `vendor/solid_errors/v0.9.1/lib/generators/solid_errors/install/install_generator.rb:1-30`
  — `SolidErrors::InstallGenerator < Rails::Generators::Base`;
  `source_root File.expand_path("templates", __dir__)`;
  `add_solid_errors_db_schema` (`template "db/errors_schema.rb"`);
  `configure_solid_errors`, an `insert_into_file` on
  `config/environments/production.rb` with
  `after: /^([ \t]*).*?(?=\nend)$/` and a block returning seven lines, each
  prefixed `\1` so it takes the indentation of the last line before `end`:
  a blank line, `# Configure Solid Errors`, `connects_to = { database: {
writing: :errors } }`, `send_emails = true`, `email_from = ""`,
  `email_to = ""`, and `username` / `password` read from
  `Rails.application.credentials.dig(:solid_errors, …)`.
- `…/install/USAGE:1-8`.
- `…/install/templates/db/errors_schema.rb:1-27`.

`packages/solid-cable/lib/generators/solid-cable/install/install-generator.ts`
and its `templates/db/cable_schema.ts.tt` are the shapes to follow, including
the generated constants file and `methodAdded` registration.

## Acceptance criteria

- [ ] `lib/generators/solid-errors/install/install-generator.ts` ports the
      class with both methods under their Rails names, registered through
      `methodAdded` in the gem's order. The generator's namespace is
      `solid-errors:install`.
- [ ] `templates/db/errors_schema.ts.tt` is the schema as a trails schema
      file, column for column and index for index, with the foreign key; it
      and `test/support/errors-schema.ts` define the same schema, and a test
      compares the two so they cannot drift.
- [ ] `configure_solid_errors` inserts into
      `config/environments/production.ts`. Ruby's file ends
      `…\nend`; the trails file ends differently, so the `after:` pattern's
      lookahead targets the closing line a generated trails
      `production.ts` actually has. That one pattern change is receipted at
      the call site. The `\1` indentation capture is kept: the inserted
      lines take the indentation of the last configuration line.
- [ ] The inserted lines are the gem's seven, translated:
      `config.solidErrors.connectsTo = { database: { writing: "errors" } }`,
      `sendEmails = true`, `emailFrom = ""`, `emailTo = ""`, and `username` /
      `password` from
      `Trails.application.credentials.dig("solid_errors", "username")`. A
      credentials key is data and keeps its spelling, as the app generator's
      `config/storage.ts.tt:15` keeps `"access_key_id"`.
- [ ] Running the generator twice does not insert the block twice if the gem
      does not either; check `insert_into_file`'s idempotence in thor and
      match it.
- [ ] `USAGE` is ported with `bin/trails generate solid-errors:install`.
- [ ] `test/generators/install-generator.trails.test.ts` runs the generator
      into a temporary app (as
      `packages/solid-cable/test/generators` does) and asserts the schema
      file's content and the production config's seven lines at the right
      indentation.
- [ ] `package.json`'s `build:templates` copies the templates to `dist`, and
      the generator is discoverable from an app that depends on the package.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/generators
pnpm parity:changed
```
