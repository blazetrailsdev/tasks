---
title: "include-this-in-a-static-block-is-recorded"
status: draft
updated: 2026-12-31
rfc: "0332-parity"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`packages/parity/lib/api-compare/extract-ts-api.ts`, in the include-detection pass of `extractPackage`, reads only `include(Host, Mod)`, where the host is an identifier: `if (!ts.isIdentifier(hostArg)) return;`. `include(this, Mod)` is dropped without a word. Trails writes it in a class's `static` block, and `packages/*/lib` holds about 259 such calls against about 720 with a named host, so those hosts get no `extends` edge and none of the module's methods from the pass.

Reproduction, on invented names:

```ts
import { Enumerable, include } from "@blazetrails/ruby-compat";
export class Shelf {
  static {
    include(this, Enumerable);
  }
  each(block: (book: string) => void): void {}
}
```

`stdlib-mixin-surface.json` reports `Shelf` with `mixesIn: false`. Written `include(Shelf, Enumerable);` after the class it is `true`.

`include(this, …)` inside a method or a mixin hook has a host only the caller knows and stays unread.

## Acceptance criteria

- [ ] `include(this, Mod)` and `extend(this, Mod)` directly in a class's `static` block are recorded on that class, with an extractor test.
- [ ] One inside a method or a mixin hook is still not recorded.
- [ ] The PR gives the arity and parameter-name pair counts of every trails package before and after. A mismatch this uncovers is converged or has a story, not a raised mark.
