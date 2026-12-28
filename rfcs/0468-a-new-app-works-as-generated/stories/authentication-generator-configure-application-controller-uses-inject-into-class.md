---
title: "authentication-generator-configure-application-controller-uses-inject-into-class"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:16:20Z"
assignee: "authentication-generator-configure-application-controller-uses-inject-into-class"
blocked-by: null
closed-reason: null
---

## Context

`AuthenticationGenerator#configure_application_controller` is one call:
`inject_into_class "app/controllers/application_controller.rb", "ApplicationController", "  include Authentication\n"`
(`vendor/rails/v8.0.5.2/railties/lib/rails/generators/rails/authentication/authentication_generator.rb:34-36`).
The trails port (`packages/trailties/lib/generators/trails/authentication/authentication-generator.ts:73-87`,
constants `:115-120`) is a hand-rolled regex splice: it adds imports, an
`Included<>` interface, a `declare static allowUnauthenticatedAccess` line and
only then a `static { include(this, Authentication); }` block. So the line after
the class line is the `declare static`, and
`authentication-generator.test.ts` ("authentication generator", "... with api
flag") asserts that line where Rails asserts `"  include Authentication\n"`
(`authentication_generator_test.rb:39`, `:84`).

## Acceptance criteria

- [ ] `configureApplicationController` calls `injectIntoClass` with the TS include as its content, so the include block is the first thing in the class body; any import/surface additions follow Rails' decomposition or carry receipts.
- [ ] The two tests' second assertion checks the include line (per packages/trailties/CLAUDE.md, "A generated file is TypeScript").
