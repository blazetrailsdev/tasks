---
title: "parity:api records include and extend imported from ruby-compat"
status: in-progress
updated: 2026-12-31
rfc: "0332-parity"
cluster: api-compare
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12108
claim: "2026-12-31T03:09:23Z"
assignee: "parity-inlined-from-pairs-a-module-that-only-a-module-includes"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/extract-ts-api.ts:2293` and `:2459` (trails `1ed6a286ce`) record an `include(Host, Mod)` or `extend(Host, Mod)` call only in a file that imports the function from exactly `"@blazetrails/activesupport"`. `ruby-compat` exports the same functions, from its barrel and from `@blazetrails/ruby-compat/include`, and a port that does not depend on Active Support has no other source for them. In such a file the call is skipped: the host gets no `extends` edge and none of the module's methods, and nothing says so.

Found in RFC 0409, where every `include` comes from `ruby-compat`. A scratch copy of parity 0.1.0-alpha0.19 that accepts the three specifiers changed that repository's numbers as follows; no mismatch appeared and the method count did not move.

| `parity api --privates --calls`        | released | patched |
| -------------------------------------- | -------- | ------- |
| arity pairs compared                   | 445      | 551     |
| parameter-name pairs compared          | 317      | 382     |
| body-pin pairs                         | 653      | 827     |
| stdlib mixins reported as not mixed in | 7 of 7   | 4 of 7  |

So 106 pairs had no arity check and 65 no parameter-name check. Trails' own packages import `include` or `extend` from `ruby-compat` too, and were not measured.

Reproduction, on invented names:

```ruby
# shelf.rb
class Shelf
  include Enumerable
  def each(&block) = @books.each(&block)
end
```

```ts
// shelf.ts
import { Enumerable } from "@blazetrails/ruby-compat/enumerable";
import { include } from "@blazetrails/ruby-compat/include";
export class Shelf {
  each(block: (book: string) => void): void {}
}
include(Shelf, Enumerable);
```

`stdlib-mixin-surface.json` reports `Shelf` with `mixesIn: false`. With `include` imported from `@blazetrails/activesupport` it is `true`.

## Acceptance criteria

- [ ] `include` and `extend` are recorded when imported from `@blazetrails/activesupport`, `@blazetrails/ruby-compat` or `@blazetrails/ruby-compat/include`, with an extractor test for each specifier.
- [ ] A local function of the same name that comes from none of them is still not read as a mixin.
- [ ] The PR gives the arity and parameter-name pair counts of every trails package before and after. A mismatch this uncovers is converged or has a story, not a raised mark.
