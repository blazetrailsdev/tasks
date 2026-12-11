---
title: "devise-controllers-generator"
status: in-progress
updated: 2026-12-11
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11361
claim: "2026-12-11T18:25:22Z"
assignee: "devise-controllers-generator"
blocked-by: null
closed-reason: null
---

## Context

Split from `devise-generators` (LOC ceiling). The install, devise and
active_record generators landed in `packages/devise/lib/generators/`; this story
ports `Devise::Generators::ControllersGenerator`
(`vendor/devise/v5.0.4/lib/generators/devise/controllers_generator.rb:1-46`) to
`packages/devise/lib/generators/devise/controllers-generator.ts`, with its
templates `lib/generators/templates/controllers/{confirmations,omniauth_callbacks,passwords,registrations,sessions,unlocks}_controller.rb`
and `README` as TS `.ts.tt` templates emitting
`app/controllers/<scope>/<name>-controller.ts`. Model on
`packages/devise/lib/generators/devise/install-generator.ts` (sourceRoot,
methodAdded, `readme`). Templates are built by
`packages/devise/test/support/build-templates.ts` (already registered in
`packages/trailties/test/support/global-setup.ts`); tests run in the
`trailties` vitest project (`packages/devise/test/generators/**`).

## Acceptance criteria

- `ControllersGenerator` ported (`CONTROLLERS`, `scope` argument,
  `controllers` class option with `-c` alias, `createControllers`,
  `showReadme`).
- `vendor/devise/v5.0.4/test/generators/controllers_generator_test.rb` ported
  to `packages/devise/test/generators/controllers-generator.test.ts`, names verbatim.
