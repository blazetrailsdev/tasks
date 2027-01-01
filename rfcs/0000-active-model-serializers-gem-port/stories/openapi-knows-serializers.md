---
title: "trails openapi: find the serializer that an action renders"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: openapi
packages: ["trails-tsc", "active-model-serializers"]
deps: ["ams-railtie"]
deps-rfc: []
est-loc: 400
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`trails openapi` reads the type of `render({ json: post })` and writes the model's columns as the
response (RFC 0261). With this package installed the response is what `PostSerializer` writes, so the
document, and the typed client made from it, would be wrong with no warning.

This story finds the serializer and the settings for each render. Until `openapi-serializer-shapes`
lands, such a response is written as untyped (`packages/trails-tsc/lib/plugins/openapi.ts:419`),
which is already better than a wrong one.

- **Options on the render**: `serializer`, `eachSerializer`, `adapter` and `namespace`, when literal.
- **By name**, for the model or each model of a collection: the same order as `LookupChain::DEFAULT`,
  over the classes in `app/serializers`, then the model's superclasses. The controller's directory
  gives its namespace.
- **Settings** (`adapter`, `keyTransform`, `defaultIncludes`, `jsonapi*`) come from the app's own
  config. `buildOpenapi` already boots the app (`openapi.ts:2625`), so an initializer has run. They
  are passed to `openapiDocument` as an argument, as `templates` is, so tests need no app.
- The package is imported only if the app has it, as `loadModelsPlugin` does.

## Acceptance criteria

- [ ] The right serializer is found for: a model, a relation, an array, a namespaced controller, a subclass of a model with a serializer, and each literal option.
- [ ] `adapter: false`, and a model with no serializer, still give the model's shape.
- [ ] A custom `serializerLookupChain`, or an option that is not literal, gives an untyped response and a warning with the file and line.
- [ ] An app without the package gets the same document as before.
