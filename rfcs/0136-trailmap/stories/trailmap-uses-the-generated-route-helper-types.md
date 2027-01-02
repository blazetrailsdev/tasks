---
title: "trailmap uses the generated route helper types"
status: draft
updated: 2027-01-02
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in trailmap#315. `trails-tsc-views build` writes `.trails/routes-augmentation.d.ts`, which types every named route helper on `ActionController.Base` from `config/routes.ts`. `trails new` includes that file in its `tsconfig.json` (`packages/trailties/lib/generators/trails/app/templates/tsconfig.json.tt`). trailmap's `tsconfig.json` includes `.trails/template-registry-augmentation.d.ts` and `.trails/views`, but not this one.

So trailmap still declares 28 helpers by hand in `app/controllers/application-controller.ts` (`declare rfcsPath: RouteHelper;` and so on) and `newUserSessionPath` in `app/controllers/users/omniauth-callbacks-controller.ts`. Renaming a route's `as:` compiles and then fails at request time.

`rails/DEVIATIONS.md`, "trails: route helpers have no generated types", says trails emits no such types. That is no longer true.

Tried on alpha0.23: with the file added to `include` and all 29 declarations deleted, `pnpm build --noEmit` reported no type errors.

## Acceptance criteria

- `tsconfig.json` includes `.trails/routes-augmentation.d.ts`.
- No controller declares a route helper by hand, and the `RouteHelper` type is gone.
- Calling a helper for a route that does not exist fails `pnpm build`.
- The `rails/DEVIATIONS.md` entry "route helpers have no generated types" is deleted.
- CI's `typecheck` job passes, including its views build before `pnpm build`.
