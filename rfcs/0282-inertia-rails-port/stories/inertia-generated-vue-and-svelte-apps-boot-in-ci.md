---
title: "CI boots the Vue and Svelte apps the Inertia generators make"
status: done
updated: 2026-12-27
rfc: "0282-inertia-rails-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11965
claim: "2026-12-27T22:39:18Z"
assignee: "inertia-generated-vue-and-svelte-apps-boot-in-ci"
blocked-by: null
closed-reason: null
---

## Context

trails#11953 made CI boot an app from the Inertia generators, but only for React. `scripts/generated-app-smoke.sh` runs `inertia:install --framework react --typescript`, then `inertia:scaffold Note body:string`, and `scripts/generated-app-inertia.mjs` drives the pages in Chromium.

Vue and Svelte take different arms of `packages/inertia/lib/generators/inertia/install/install-generator.ts`: their own entries in `frameworks.yml` (`vue:` at line 26, `svelte:` at line 49), `isSvelte()`'s `svelte.config.js` and `tsconfig.app.json`, the layout's `viteTag()` without the `inertia.tsx` name, and no `viteReactRefreshTag`. They also have their own page templates under `packages/inertia/lib/generators/inertia-templates/scaffold/templates/{vue,svelte}/`. The generator tests compare those files as text. The apps were last booted by hand for trails#11896.

The gem's counterpart is `vendor/inertia_rails/v3.24.0/lib/generators/inertia/install/install_generator.rb`.

The browser script finds pages by role, label and text, so it should need little change. The smoke runs one app from start to finish and `inertia:install` edits it in place, so a second framework needs its own copy of the app as it was before the install.

## Acceptance criteria

- CI runs `inertia:install` and `inertia:scaffold` for Vue and for Svelte, boots each app from the packed packages, and drives it with `scripts/generated-app-inertia.mjs`.
- At least one of the two runs with `--tailwind`, which `installTailwind` handles in `install-generator.ts`.
- `trails build` passes in each app.
- The added CI time is stated in the PR.
