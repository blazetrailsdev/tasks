---
title: "trails-tsc flags only the models an indirect skipTimeZoneConversionForAttributes write reaches"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#12060
claim: "2026-12-30T03:45:51Z"
assignee: "actionview-and-actioncable-logger-slots-are-typed"
blocked-by: null
closed-reason: null
---

## Context

trails#12049 types a datetime column as `TimeWithZone | Time` when `skipTimeZoneConversionForAttributes` (`x` below) may be written elsewhere. Rails skips only the names in the list the class holds at run time (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:69,83-88`), so a wider type on a model whose list never changes makes an app add a cast. These are wider than needed:

- `linkedNodes` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:701`) links whole top-level statements: `f(Post, User)` flags `User` even if `f` writes only its first parameter, and two loops inside one function are linked.
- `isChangedLater` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:643`) matches names without scope: inside one `describe`, `it("a", () => { const l = Post.x; log(l); })` and `it("b", () => { const l = []; l.push(1); })` flag `Post` and its parent's descendants.
- `readAssignedList` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:741`) reads `Object.assign` only when no source has a spread or computed key, so `Object.assign(this, { ...more, x: ["sent_at"] })` is not read, though the later key always wins.
- `isChangedLater` also counts a value computed from the list as holding it: `const s = JSON.stringify(Post.x); seen.push(s);`, `const t = Post.x === other; seen.push(t);`, `const s = Array.from(Post.x); s.push("a");`, and `[...new Set(Post.x)]` followed by a push. A string, a boolean or a copy cannot change the list.
- the `TypeReference` check in `add` (inside `readSkipListWrites`) counts any type argument, so an instance type flags its model: `function f(k: typeof User): Promise<Post> { (k as any).x = []; }` and a parameter `ps: Array<Post>` both flag `Post`.

Converged shape: the columns get `Time` or `TimeWithZone` exactly where the run-time list is known from the source.

## Acceptance criteria

- A name resolves to its nearest enclosing declaration, so the two `it` blocks above flag nothing.
- `f(Post, User)` flags only the models whose parameter `f` writes, for a function declared in the same file.
- The computed values and the instance types above flag nothing, while `k: Class<Post | User>` with `k.x = []` still flags both.
- `Object.assign(this, { ...more, x: ["sent_at"] })` types `sent_at` as `Time`.
- Every "types each column ..." case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts` still passes, and a 1000-line file still virtualizes in under a second.
