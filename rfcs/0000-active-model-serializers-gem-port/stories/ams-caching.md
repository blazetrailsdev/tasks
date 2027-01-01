---
title: "Cache serialized attributes"
status: draft
updated: 2027-01-01
rfc: "0000-active-model-serializers-gem-port"
cluster: caching
packages: ["active-model-serializers"]
deps: ["ams-associations", "ams-rendering-events"]
deps-rfc: []
est-loc: 410
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`cache key: "post", expires_in: 3.hours` stores a serializer's attributes. With `only:` or
`except:` it stores part of them and computes the rest (fragment caching). Collections read all
their keys in one `read_multi`.

- **The digest.** The key includes an MD5 of the serializer's source file, so a change to the
  class changes the key. Ruby finds the file from `caller` in `inherited`. JS has no such hook, so
  the port reads the file name from the call stack at the class's first macro call, with
  `callerLocations` (RFC § 5). A subclass that only adds methods makes no macro call, so its digest
  is the MD5 of `String(klass)`. It must not take its parent's.
- **`cache_store`** may be set after the class is defined. The `NullStore` branch handles that.
- `perform_caching` is memoized in a class variable, shared by all serializers.
- Values are awaited before they are written.

Upstream files. Line counts leave out comments and blanks; test counts are test
definitions.

`vendor/active_model_serializers/v0.10.16/lib/active_model/serializer/concerns/`:

- `caching.rb` (193 lines)

`vendor/active_model_serializers/v0.10.16/test/serializers/`:

- `caching_configuration_test_isolated.rb` (133 lines, 22 tests)

## Acceptance criteria

- [ ] Editing a serializer's file changes its cache keys after a restart, both for TypeScript run directly and for a built app.
- [ ] Trails-only: changing a method of a subclass that has no macro changes its digest.
- [ ] Without a file system, or for a class defined in a console, the upstream warning is printed once and caching still works.
- [ ] `useSha1Digests` picks SHA-1.
- [ ] Every test above is ported under its upstream name and passes, less those RFC § 9 sends to a later story.
