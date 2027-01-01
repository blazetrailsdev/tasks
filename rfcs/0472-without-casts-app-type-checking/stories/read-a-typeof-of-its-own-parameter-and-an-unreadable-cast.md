---
title: "Read a typeof of a type's own parameter, and leave an unreadable cast of a literal unread"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#12137
claim: "2026-12-31T22:51:36Z"
assignee: "count-a-held-require-as-a-load-of-a-concern"
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#12113, in the typing of an app's scopes (`packages/activerecord-cli/lib/type-virtualization/walker.ts`). There is no Rails counterpart for the typing itself; the value being typed is what `scope` returns: `vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb:566-572`.

1. **`typeof` of a type's own parameter is unread.** `known` returns `undefined` when a `TypeQuery` names a binding whose scope is not the source file (`isLocal`, `walker.ts:1620`). It also does so when the binding is inside the type that is emitted, where the name is valid. `return a as (r: Page) => typeof r;` is `any`, and `return ((r) => r) as (r: Page) => typeof r;` is `(...args: any) => unknown`. Before trails#12113 both were `(r: Page) => Page`, which is right. Fix: skip a binding inside `type`, with `&& !isIn(type, bindingOf(name)!)`.

2. **A cast to a type that cannot be read keeps the empty literal's type** (the `AsExpression` case in `readType`). With `interface I { k?: number }` declared in the scope, or not exported by the concern's file, `const z = {} as I; z.k = 1; return z;` is `{}`, so `.k` on the result is an error in a valid app. `[] as I[]` is `unknown[]`. The annotated form `const z: I = {}` is `any`, which is right.

3. **Test rows cut to fit the line limit of trails#12113.** They passed when they were removed from `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`. Get them back with `git diff f39a0933ad bf09f1d112 -- <that file>`, or, after the squash merge, from here:

```ts
// "types a model that includes no concern beside one included through %s"
["two models", "include(Post, Acc);\ninclude(User, Acc);", TIME, TIME], // config/zone.ts must then not include Acb in User
["a named createRequire()", 'const q = createRequire(u);\nmix(User, q("#acc").Acc);'],
["a chosen model", "const M = c ? Post : User;\ninclude(M, Acc);"],
// "types a scope by the value each return form gives"
["return a + 1;", "string | number | bigint"],
["return a + Page.named();", "string"],
['return Page.load()["title"];', "string"],
["let n;\nreturn (n = Page.load());", "Page"],
["return (b ??= Page.load());", "Page"],
["let p = 1;\nif (a) p = Page.load();\nreturn p;", "number | Page"],
["const { title } = Page.load();\nreturn title;", "string"],
["const [p, ...rest] = Page.all();\nreturn rest;", "Page[]"],
["const { n = 1 } = Page.opts();\nreturn n;", "number"],
["let p;\n[p = 1] = Page.all();\nreturn p;", "number | Page"],
["for (const k in a) return k;", "string | null"],
["return n;", "number"],
["return h(b);\nfunction h(x) { return x instanceof Page; }", "boolean"],
["return h(1, Page.load());\nfunction h<T>(...xs: T[]): Set<T> {}", "Set<number | Page>"],
["return h({ T: b! });\nfunction h<T>(x: { T: T }): T {}", "Page"],
["return h([b!]);\nfunction h<T extends any[]>(x: [...T]): T {}", "Page[]"],
```

## Acceptance criteria

- Both forms in item 1 are `(r: Page) => Page` in `trails-tsc` and in the editor plugin. `typeof` of a binding outside the emitted type stays unread, with no `Cannot find name` error.
- A cast of an object or array literal to a type that cannot be read is `any`, as the annotated form is.
- Items 1 and 2 have rows in "types a scope by the value each return form gives", and the rows in item 3 are back and pass.
