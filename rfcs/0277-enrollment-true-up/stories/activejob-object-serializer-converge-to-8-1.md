---
title: "ObjectSerializer converges to 8.1 (deserialize message, @template)"
status: in-progress
updated: 2026-12-11
rfc: "0277-enrollment-true-up"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11362
claim: "2026-12-11T18:19:34Z"
assignee: "activejob-object-serializer-converge-to-8-1"
blocked-by: null
closed-reason: null
---

## Context

In Rails v8.1.4.1, `ObjectSerializer#deserialize` raises `NotImplementedError, "#{self.class.name} should implement a public #deserialize(hash) method"` (`vendor/rails/v8.1.4.1/activejob/lib/active_job/serializers/object_serializer.rb:47-49`). `packages/activejob/lib/serializers/object-serializer.ts` still raises a bare `NotImplementedError()`. trails#11349 tried the 8.1 message, and `blazetrails/rails-error-parity` rejected it with "Rails raises `NotImplementedError` with no message here", so that rule's table still reflects the older body. In the same file, 8.1 also builds `@template` in `initialize` (`:30-33`) and merges into it in `serialize` (`:42-44`), where the port builds a fresh hash on every call.

## Acceptance criteria

- `deserialize` raises the 8.1 message, and the `rails-error-parity` table entry is updated to match.
- `ObjectSerializer` is ported with its 8.1 `@template` constructor and `serialize` body.
