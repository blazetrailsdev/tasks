---
title: "Typed serialize methods: admits Base-declared readers such as signed_id"
status: done
updated: 2026-11-30
rfc: "0261-typed-json-openapi"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#10949
claim: "2026-11-30T18:57:23Z"
assignee: "openapi-components-keyed-on-real-serialized"
blocked-by: null
closed-reason: null
---

## Context

`serializable_hash`'s `methods:` sends any public method of the record
(`vendor/rails/v8.0.5.2/activemodel/lib/active_model/serialization.rb:125-149`,
`Array(options[:methods]).each { |m| hash[m.to_s] = send(m) }`), including ones
defined on `ActiveRecord::Base` such as `signed_id`. trails'
`MethodNames<M, B>` (`packages/activemodel/lib/serialization.ts:378`) excludes
`keyof B`, so `blob.asJson({ methods: "signed_id" })` does not typecheck.
trails#10899 widened the option at
`packages/activestorage/lib/app/controllers/active-storage/direct-uploads-controller.ts:32`
(`"signed_id" as string`) and at
`packages/activerecord/test/cases/json-serialization.test.ts:117,122,320`, which
fall back to the untyped hash.

## Acceptance criteria

- [ ] `methods:` admits a reader the record answers, including Base-declared
      ones (`signed_id`), typed by its return. Review the type test that rejects
      `methods: ["save"]` (`packages/activemodel/test/serialization-types.trails.test.ts:146`)
      against Rails, which accepts any public method.
- [ ] The `as string` widening in direct-uploads-controller.ts:32 is removed.
