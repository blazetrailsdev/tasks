---
title: "scaffold-overrides-with-different-required-keywords"
status: in-progress
updated: 2026-12-30
rfc: "0394-rails-app-migration-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12052
claim: "2026-12-30T01:47:32Z"
assignee: "app-migration-readiness-table-names-apply-app-acronyms"
blocked-by: null
closed-reason: null
---

## Context

`ScaffoldedFile#parameters` in `packages/app-parity/lib/scaffold.ts` adds the keywords of the
overridden method to an override's options type, as optional (trails#12042). That is enough while the
keywords of the overridden method are optional. When both methods have required keywords and they
differ, the two types still do not fit each other:

```ruby
class Memory
  def close(force:) = 1
end
class SharedMemory < Memory
  def close(reason:) = 1
end
```

scaffolds `close({ force }: { force: unknown })` and
`close({ reason }: { reason: unknown; force?: unknown })`. Neither options type is assignable to the
other, so `tsc` reports TS2416 on `SharedMemory#close`. Ruby allows the override.

## Acceptance criteria

- Both files of the example typecheck, and each still names every keyword of its Ruby method.
- `packages/app-parity/test/scaffold.test.ts` covers it, in the test for overrides with other
  keywords, and fails without the change.
