---
title: "trailties: a new app's ESLint config rejects unawaited and misused promises"
status: in-progress
updated: 2026-12-23
rfc: "0416-pundit-gem-port"
cluster: pundit-framework
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11770
claim: "2026-12-23T20:17:16Z"
assignee: "generated-app-lints-unawaited-promises"
blocked-by: null
closed-reason: null
---

## Context

RFC § Design 3 and Open question 2. `trails new` writes `eslint.config.mjs` with
`tseslint.configs.recommended`, which has no type information
(`packages/trailties/lib/generators/trails/app/templates/eslint.config.mjs.tt`). So
nothing reports these two, and TypeScript does not either:

```ts
this.authorize(post); // never awaited: the action carries on
if (!policy(post).isEdit()) return; // a promise: never returns
```

RFC 0407 (flipper) § Design 3 needs the same rules. Views are not in scope: ESLint
does not read them, and `views-reject-a-promise-used-as-a-condition` covers them.

## Acceptance criteria

- [ ] A new app's config turns on `no-floating-promises` and
      `no-misused-promises`, with the type information they need.
- [ ] `no-misused-promises` does not report async actions, callbacks or view blocks
      that trails itself awaits.
- [ ] A freshly generated app, with a scaffold, lints clean, and a test proves
      both lines above are reported.
- [ ] The PR states the lint time of a generated app before and after.
