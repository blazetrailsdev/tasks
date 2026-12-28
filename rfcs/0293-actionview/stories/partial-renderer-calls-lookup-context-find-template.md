---
title: "PartialRenderer#findTemplate calls lookupContext.findTemplate, not find"
status: draft
updated: 2026-12-28
rfc: "0293-actionview"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`PartialRenderer#find_template` calls `find_template` on the lookup context
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/renderer/partial_renderer.rb:278-281`):

```ruby
def find_template(path, locals)
  prefixes = path.include?(?/) ? [] : @lookup_context.prefixes
  @lookup_context.find_template(path, prefixes, true, locals, @details)
end
```

The port calls `find` instead
(`packages/actionview/lib/renderer/partial-renderer.ts:120`,
`this.lookupContext.find(path, prefixes, true, locals, this.details)`).

trails#8133 chose `find` because `LookupContext#findTemplate` could not then
take Rails' arguments. It now can: `packages/actionview/lib/lookup-context.ts:328`
has `find`'s signature and delegates to it, as Rails' `alias :find_template :find`
does (`vendor/rails/v8.1.4.1/actionview/lib/action_view/lookup_context.rb:133`).
`template-renderer.ts:90` and `:179` already call `findTemplate`. This call site
was not switched back. Seen again while editing the method in trails#11951.

## Converged shape

`return this.lookupContext.findTemplate(path, prefixes, true, locals, this.details)`.
The `dasherize` arm above it is receipted `PERMANENT` and stays.

## Acceptance criteria

- `PartialRenderer#findTemplate` calls `this.lookupContext.findTemplate` with Rails' argument list.
- `pnpm parity:api:calls` and `pnpm parity:api:calls:args` report no new row for `renderer/partial-renderer.ts`.
- The actionview render tests pass unchanged.
