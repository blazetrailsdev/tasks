---
title: "autoloadPlugin leaves the public exports and its config cast survives lint --fix"
status: in-progress
updated: 2026-12-13
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11388
claim: "2026-12-13T03:02:39Z"
assignee: "trails-esbuild-preset-is-deleted-for-the-vite-targets"
blocked-by: null
closed-reason: null
---

## Context

After trails#11376, `autoloadPlugin()` (`packages/vite-server-trails/lib/autoload.ts`) called with no
`resolveRoot` fills autoload tables but marks no application root, so an unconsulted table does not
raise. That form exists for trails' own trailties vitest project (`vitest.config.ts`), whose root is
the repository. `packages/vite-server-trails/lib/index.ts` also exports `autoloadPlugin`, so an
application calling it bare silently loses the raise. `trailsPlugin` passes `applicationRoot` and is
unaffected. The repo's only bare caller imports `lib/autoload.js` directly, not the index.

In the same file, `config()` returns `{ test: { env: … } } as UserConfig`.
`@typescript-eslint/no-unnecessary-type-assertion` warns that the cast is unnecessary and
`eslint --fix` removes it, after which `tsc -b packages/vite-server-trails` fails. The lint-staged
hook or a full-tree `pnpm lint --fix` (CLAUDE.md, "Before you open the PR", step 7) can therefore
break the build.

There is no Rails counterpart; this is Vite integration.

## Acceptance criteria

- [ ] `autoloadPlugin` is no longer exported from `lib/index.ts`, after checking that no example,
      generator template or trailmap imports it from the package.
- [ ] The return of `config()` type-checks without a cast that lint removes, and
      `eslint --fix` followed by `tsc -b` on the package is clean.
