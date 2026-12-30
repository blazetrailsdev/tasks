---
title: "A generated app passes its own bin/eslint, Prettier half included"
status: in-progress
updated: 2026-12-30
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12090
claim: "2026-12-30T20:33:03Z"
assignee: "generated-app-passes-its-own-prettier-check"
blocked-by: null
closed-reason: null
---

## Context

A generated app's lint job fails before anyone edits a file. The generated `.github/workflows/ci.yml` runs
`bin/eslint --format stylish`, and `bin/eslint` (`packages/trailties/lib/generators/trails/app/templates/bin/eslint.tt`)
runs `eslint` and then `prettier --check`. ESLint passes on a new app with a scaffold and the authentication
generator. Prettier does not, and exits 2.

Rails' generated CI runs `bin/rubocop -f github`, and the Rails templates pass `rubocop-rails-omakase` as generated
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/github/ci.yml.tt`).
`config.generators.apply_rubocop_autocorrect_after_generate!` is commented out in a new app's `development.rb`.

Three groups of files fail, found with `trails new ci`, `vite:install`, `active-storage:install`,
`generate scaffold Post title:string photo:attachment`, `generate mailer`, `generate controller Pages home`
and `generate authentication`:

- **A parse error.** `test/fixtures/users.yml` holds TSE tags, which Prettier cannot read as YAML.
- **Build output and lock files not in `.prettierignore`.** `public/vite*/`, `pnpm-lock.yaml`.
- **Files whose text is not Prettier's.** The scaffold and authentication controllers and their tests, an empty
  helper (`export const PagesHelper = {\n};`), `db/schema.ts` (the schema dumper's long `t.index` and
  `ctx.addForeignKey` lines), copied engine migrations (built `.js` with four-space indents),
  `config/initializers/content-security-policy.ts` after `vite:install`, `app/javascript/entrypoints/application.js`
  and `eslint.config.mjs`.

Whether a line passes 100 columns depends on the resource's name, so fixed template text cannot pass for every name.

## Acceptance criteria

- `bin/eslint` exits 0 in a new app after each of the generators above, with no hand edits, for a short and a long
  resource name.
- `scripts/generated-app-smoke.sh` runs `bin/eslint .`, the command the generated workflow runs, in place of
  `pnpm exec eslint .`.
- `bin/eslint` still fails on a badly formatted file a developer wrote.
