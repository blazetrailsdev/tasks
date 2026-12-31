---
title: "trails-tsc follows a skip list through instances, mixins and third files"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: trails#12125
claim: "2026-12-31T16:29:53Z"
assignee: "trails-tsc-follows-a-list-through-instances-and-third-files"
blocked-by: null
closed-reason: null
---

## Context

`trails-tsc` and the editor plugin still miss some writes to a model's `skipTimeZoneConversionForAttributes` (`x` below), so the column stays `TimeWithZone` although the list changes at run time (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`). Found by probing trails#12098 and in its reviews. Before that PR, `main` flagged the ones marked (lost), through its broad name matching; it missed the others too.

- A constructor parameter property: `new Svc(Post).run();`, with `constructor(private k: any) {}` and `run() { this.k.x = []; }`.
- A list one file stores and a third file changes: `keeps(Post.x)` in one file and `keptList().push(1)` in another; also `setReg(Post.x)` in one and `reg.push(1)` in another, `reg` being an exported `let`.
- (lost) A model kept by a static method that a mixin adds: `s.add(Post); s.get().x = [];`, with `class s extends Mix(Object) {}` and `const Mix = (B: any) => class extends B { static add(l: any) { this.k = l; } static get() { return this.k; } }`. A list kept the same way is followed.
- (lost) A static method called through a local that holds `this`, or by a computed key: `static a(k) { const self = this; self.b(k); }` and `(this as any)[name](k)`, called as `Ds.a(Post)`, where only the subclass `Ds`'s `b` writes the list. `calledStatics` and `usersOfStatic` accept only `this.b`.
- (lost) A function an async function returns, called in `.then`: `curry(Post.x).then((f: any) => { f().push("a"); })` with `async function curry(l: any) { return () => l; }`. `(await curry(Post.x))()` is followed.
- (lost) A returned function taken from an array by a pattern: `const [g] = f(Post.x); g().push("a");` with `function f(l: any) { return [() => l]; }`. `f(Post.x)[0]()` is followed.
- (lost) The same array iterated: `for (const g of f(Post.x)) g().push("a");`, `f(Post.x).forEach((g: any) => g().push("a"))` and `f(Post.x).map((g: any) => g())[0].push("a")`.
- A model passed to another file's instance method: `new S().f(Post)` with `f(k) { k.x = []; }`, also with the instance held in a local or the method inherited.
- A class held in a local: `const K = W; K.f(Post)`.
- An imported function exported again as a const: `import f from "./d.js"; export const q = f;`.
- A function in an exported `namespace`.
- A module's models taken by iteration: `import * as ms from "../app/models/post.js"; for (const k of Object.values(ms) as any[]) k.x = [];`.
- Another file's function that writes the list by an assignment pattern: `export function f(k: any) { ({ v: k.x } = { v: [] } as any); }`, called as `f(Post)`.
- A model taken from a module by a parameter or an assignment pattern: `function g({ Post: P }: any) { P.x = []; } g(ms);` and `({ Post: P } = m)`, with `ms` and `m` holding the model file's module.

`nodesFrom`, `reachedBy` and `calledStatics` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts` choose which code of other files the flow reads. They do not follow a constructor's callers or a mixin called in an `extends` clause, and they read callers and callees of the starting file but not other users of the storing file. `flowOver` in `value-flow.ts` follows the values.

Two shapes are typed too widely since trails#12098, where `main` left the column `TimeWithZone`:

- A list an exported instance only reads: `s.add(Post.x); s.rd();` through `import * as e`, with `export const s = new S()` and `class S { l: any; add(k: any) { this.l = k; } rd() { this.l.join(); } go() { this.l.push("a"); } }`. Nothing calls `go`. The static form is exact, and `main` flags the one-file form too.
- `const [, q] = arguments; o.l = q`, with the list passed at another position.

## Acceptance criteria

- Each form above types the column `TimeWithZone | Time` in both tools, and leaves a model that is not passed at `TimeWithZone`.
- Both shapes typed too widely leave the column `TimeWithZone`.
- A constructor or a third file that only reads the list leaves the column `TimeWithZone`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
