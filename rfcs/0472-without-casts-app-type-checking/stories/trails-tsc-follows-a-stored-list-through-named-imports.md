---
title: "trails-tsc follows a stored skip list through named imports"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#12098
claim: "2026-12-31T00:29:59Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

A `skipTimeZoneConversionForAttributes` list that another file's function stores, and that is read back and changed later, is still missed in some spellings, so the column stays `TimeWithZone` although the list changes at run time (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`). trails#12081 follows the namespace form, a named class inside a function, and a plain passed object. Found in its review; `x` is the list:

- Named or default imports at the top level: `import { W } from "./f.js"; W.add(Post.x); W.get().push("a");`, also `W.fill()` and `W.k.push("a")`.
- Named module functions, even inside a function: `import { keeps, kept } from "./f.js"; keeps(Post.x); kept().push("a");`.
- Inside the called function: `const t = o; t.l = q`, `Object.assign(o, { l: q })`, a second rest argument, a destructured `{ l: q, o }`, and a constructor called as `new K(Post.x, b)`.
- On a passed object only: `o.l = arguments[0]`, `arguments[1].l = q` and `for (o.l of [q]) …` in the called function, and the object passed as a member, `f(Post.x, this.s); this.s[key].push("a")` (the call holds only an identifier argument).

`main` missed all of these before trails#12081 too. The storing check is `isStoredBy` and `isGiven` in `isChangedLater`, `packages/activerecord-cli/lib/type-virtualization/walker.ts`; the statements it looks at come from `linkedNodes` in the same file. The alias and `Object.assign` forms are followed when everything is in one file, by `value-flow.ts`.

## Acceptance criteria

- Each form above types the column `TimeWithZone | Time` in `trails-tsc` and the editor plugin, and leaves a model whose list is not passed at `TimeWithZone`.
- A function that only reads the list still leaves the column `TimeWithZone`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
