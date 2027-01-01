---
title: "The stdlib mixin report accepts AsyncEnumerable for Enumerable"
status: in-progress
updated: 2027-01-01
rfc: "0332-parity"
cluster: api-compare
packages: ["parity"]
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#12151
claim: "2027-01-01T03:09:06Z"
assignee: "stdlib-mixin-surface-reads-async-enumerable"
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/stdlib-mixin-surface.ts` (`mixesIn`) looks for a mixin named exactly `Enumerable`. A class whose `each` does I/O mixes in `AsyncEnumerable` from `@blazetrails/ruby-compat/enumerable` instead, which answers the same methods as promises, and is reported as a gap.

Found in RFC 0409: once `include-and-extend-from-ruby-compat-are-recorded` is fixed, 4 classes that mix in `AsyncEnumerable` are still reported as "not mixed in". The report gates nothing, so the count is wrong and no run fails.

Reproduction, on invented names:

```ruby
class Shelf
  include Enumerable
  def each = @store.fetch_all.each { |book| yield book }
end
```

```ts
import { AsyncEnumerable, include } from "@blazetrails/ruby-compat";
export class Shelf {
  async each(block: (book: string) => unknown): Promise<void> {}
}
include(Shelf, AsyncEnumerable);
```

## Acceptance criteria

- [ ] A class that mixes in `AsyncEnumerable` where Ruby includes `Enumerable` is not a gap, with a test.
- [ ] A class that mixes in neither is still one.
