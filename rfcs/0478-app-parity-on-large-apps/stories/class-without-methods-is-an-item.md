---
title: "A class with no method or macro is an item of its level"
status: in-progress
updated: 2026-12-30
rfc: "0478-app-parity-on-large-apps"
cluster: extraction
packages: [app-parity]
deps: []
deps-rfc: []
est-loc: 110
priority: null
pr: trails#12080
claim: "2026-12-30T18:29:38Z"
assignee: "app-parity-counts-duplicate-example-titles"
blocked-by: null
closed-reason: null
---

## Context

`compareApp` skips a file with no items (`packages/app-parity/lib/app-compare.ts:372`),
and only methods and known macros are items. So these files are in no level, no total and
no missing list:

```ruby
class Novel < Book; end
class PageNotFound < StandardError; end
class BookSerializer < ShelfSerializer
  attributes :id, :title
end
```

A port can reach 100% without them. Subclasses, error classes, serializers and value
objects are often written this way.

## Acceptance criteria

- [ ] A class or module that has no counted item of its own is one item, named for the
      class, of kind `class`.
- [ ] It is matched by any export of that name in the port's file: a class, a `const`, an
      interface, a type or an enum. A Ruby class that only holds data may be a type in
      TypeScript.
- [ ] A module that only namespaces other constants is not an item, and neither is a class
      whose only content is an item already.
- [ ] `--json` and the README describe the new kind. `scaffold` still writes these files
      as it does today.
- [ ] The totals of writebook change only by such classes, and the PR lists them.
