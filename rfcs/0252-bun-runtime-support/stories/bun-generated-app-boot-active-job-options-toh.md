---
title: "bun-generated-app-boot-active-job-options-toh"
status: in-progress
updated: 2026-11-29
rfc: "0252-bun-runtime-support"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#10897
claim: "2026-11-29T13:32:00Z"
assignee: "bun-generated-app-boot-active-job-options-toh"
blocked-by: null
closed-reason: null
---

## Context

Under Bun 1.4.5, `bun bin/trails runner '…'` in a freshly generated app (`trails new --skip-install`, `@blazetrails/*` symlinked to a trails checkout) fails during boot:

```text
TypeError: options.toH is not a function
  at packages/trailties/dist/trailties/active-job.js:73 (onLoad("active_job") → except(options.toH(), …))
  at runLoadHooks (packages/activesupport/dist/lazy-load-hooks.js:35)
  at packages/activejob/lib/base.ts:153
```

Bun resolves activejob from `lib/base.ts` (source) while trailties runs from `dist/`. That suggests either a dual package instance, or `config.activeJob` not being an `OrderedOptions` under Bun. This blocks the last acceptance criterion of `zeitwerk-hooks-via-bun-plugin`, which needs a generated app to boot under Bun and an edited model to reload (trails#10886).

## Acceptance criteria

- [ ] A generated app boots under Bun (`bun bin/trails runner 'console.log(1)'` exits 0).
- [ ] Under Bun, the generated app autoloads `app/models`, and an edited model reloads in development through `ProcessAdapter.registerGenerationalLoader`.
