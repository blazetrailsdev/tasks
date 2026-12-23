---
title: "Move the website to SvelteKit 3, vite-plugin-svelte 7 and shiki 4"
status: in-progress
updated: 2026-12-23
rfc: "0284-npm-dependency-upgrades"
cluster: website
packages: ["website"]
deps: ["toolchain-moves-to-vitest-5-and-vite-8"]
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11775
claim: "2026-12-23T22:14:33Z"
assignee: "one-owner-table-for-generated-dependency-ranges"
blocked-by: null
closed-reason: null
---

## Context

`packages/website/package.json` is behind on its whole build stack, and the
2026-12-08 dependency sweep moved only its minors and patches (svelte 5.60,
tailwind 4.3, monaco 0.58; its playwright is held at 1.60.0, story
`website-playground-webkit-smoke-on-playwright-1-65`):

- `:30` `@sveltejs/kit ^2.0.0` (locked 2.55.0; latest 3.5.1)
- `:29` `@sveltejs/adapter-static ^3.0.0` (latest 4.0.1)
- `:31` `@sveltejs/vite-plugin-svelte ^5.1.1` (latest 7.3.3)
- `:37` `shiki 2.5.0` (latest 4.6.1)
- `:42` `vite ^6.0.0`, which the kit and plugin majors move (vite itself is story
  `toolchain-moves-to-vitest-5-and-vite-8`).

`typedoc` stays at `0.28.18` (`:40`): `packages/website/scripts/typedoc-dangling-symbol-ids.mjs:12`
refuses any other version, because it patches a 0.28.18 defect
(`getReflectionsFromSymbolId` returning a removed reflection). The sweep's bump
to 0.28.20 failed the website preview build on that guard and was reverted.

The site is built by `pages.yml` and `website-preview.yml`, and the playground by
`playground.yml` on three browsers; `pnpm --filter @blazetrails/website run playground:typecheck`
is part of Examples Type Check.

## Acceptance criteria

- [ ] `typedoc` moves to the latest 0.28.x: the dangling-symbol-id plugin is
      re-checked against it and either deleted (the defect is fixed upstream) or
      its version guard moved, and `docs:typedoc` builds.

- [ ] SvelteKit 3, adapter-static 4, vite-plugin-svelte 7 and shiki 4 are installed,
      with the migration each major documents applied.
- [ ] The site builds, `playground:typecheck` passes, and the playground workflow is
      green on all three browsers.
- [ ] Highlighted code blocks render the same themes and languages as before
      (shiki 2 to 4 changes the bundle and theme loading API).
