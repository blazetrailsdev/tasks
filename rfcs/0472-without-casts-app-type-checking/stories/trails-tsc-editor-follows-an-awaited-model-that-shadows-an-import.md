---
title: "The editor plugin follows an awaited model whose name the file also imports"
status: in-progress
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#12081
claim: "2026-12-30T18:18:56Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

The editor plugin loses a write to a model taken from an awaited module when the file also imports that model's name. `isLoaded` in `packages/activerecord-cli/lib/type-virtualization/module-links.ts:108` accepts a local's source only if it is itself an `await`, a `.then` parameter, or a loop written `of await`; `modelKey` in `import-extends-walker.ts` then takes any other local with an imported name for a shadow and flags nothing (trails#12068).

With `const load = () => import("../app/models/post.js")`, `Post` imported, and `x` standing for `skipTimeZoneConversionForAttributes`, these type the column `TimeWithZone | Time` in `trails-tsc` and `TimeWithZone` in the editor. Before trails#12068 the editor matched them by name:

- `const mods = await Promise.all([load()]); for (const { Post } of mods) Post.x = [];`
- `mods.forEach(({ Post }) => { Post.x = []; })`
- `Promise.all([load()]).then((ms) => { for (const { Post } of ms) Post.x = []; })`
- `for (const { Post } of (await Promise.all([load()]))) Post.x = [];`
- `{ const { Post } = (await Promise.all([load()]))[0]; Post.x = []; }`, and the same with `(await load()) ?? {}` and `c ? await load() : await load()`
- `{ const Post = (await load()).Post; Post.x = []; }`
- `let Post; ({ Post } = await load()); Post.x = [];`

The opposite mistake remains for a shadow typed `typeof a.b`: `const reg = { m: { Post: { x: ["a"] } } }; function f({ Post }: typeof reg.m) { Post.x = []; }` is `TimeWithZone` in `trails-tsc` and `TimeWithZone | Time` in the editor, because `isThen` is true for any parameter with a source and no initializer, and a `typeof` annotation is a source.

Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

The converged shape: a loop's source is its iterable, and a callback parameter's source is the receiver of the call. A source is loaded if any node in it is an `await` or a local that is itself loaded. Keep the check on a `.then` receiver's own binding, so `q.then(({ Post }) => …)` on a declared `Promise` flags nothing. `isThen` also requires that the parameter has no type annotation.

## Acceptance criteria

- Each write listed above types the column `TimeWithZone | Time` in the editor plugin, as `trails-tsc` does.
- The `typeof reg.m` shadow leaves the column `TimeWithZone` in both tools, and the existing shadowing cases stay `TimeWithZone`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
