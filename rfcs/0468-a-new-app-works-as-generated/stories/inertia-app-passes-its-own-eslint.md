---
title: "inertia-app-passes-its-own-eslint"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12105
claim: "2026-12-31T02:20:00Z"
assignee: "engine-stylesheets-are-served-by-vite-trails"
blocked-by: null
closed-reason: null
---

## Context

A new app passes its own `bin/eslint` since trails#12090, and `trails generate inertia:install --framework vue --typescript --tailwind` followed by `trails generate inertia:scaffold Note body:string` breaks that. In the app `scripts/generated-app-smoke.sh` builds (its `boot_inertia` section), `bin/eslint .` reports:

- ESLint: `app/javascript/types/index.ts` 8:27, `@typescript-eslint/no-empty-object-type`.
- Prettier: `app/javascript/entrypoints/application.css`, `entrypoints/inertia.ts`, `pages/inertia_example/index.vue`, every `pages/notes/*.vue`, `types/globals.d.ts`, `types/index.ts`, and the injected plugins in `vite.config.ts`.

The files come from the templates under `packages/inertia/lib/generators`. The autocorrect that `config/environments/development.ts` turns on formats only the files a generator registers with `Generators.addGeneratedFile`, and only `.js` and `.ts` ones (`packages/trailties/lib/configuration.ts`, `applyEslintAutocorrectAfterGenerateBang`), so it does not reach these.

React and Svelte were not checked. Prettier needs `prettier-plugin-svelte` to read a `.svelte` file, and skips the file without it.

## Acceptance criteria

- [ ] `bin/eslint .` exits 0 in a new app after `inertia:install` and `inertia:scaffold`, for vue, react and svelte, with and without `--typescript` and `--tailwind`, with no hand edits.
- [ ] `boot_inertia` in `scripts/generated-app-smoke.sh` runs `bin/eslint .`.
