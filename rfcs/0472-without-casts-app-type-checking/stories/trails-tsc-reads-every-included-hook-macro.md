---
title: "trails-tsc-reads-every-included-hook-macro"
status: claimed
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-30T14:09:42Z"
assignee: "controller-render-object-spread-leaves-the-view-unresolved"
blocked-by: null
closed-reason: null
---

## Context

`readIncludedCalls` (`packages/activerecord-cli/lib/type-virtualization/included-calls.ts`) types the associations, scopes and other `readCall` macros of an `included` hook on the including model. Rails runs the hook with `class_eval` (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/concern.rb:129-140,158-171`), so everything a class body can say should count. Found in the review of trails#12063:

- `base.serialize("sent_at")` in a hook leaves the column `TimeWithZone`; in the class's own static block it gives `unknown` (`readSerializeCall` in `walker.ts`).
- `base.skipTimeZoneConversionForAttributes = ["sent_at"]` in a hook gives `TimeWithZone | Time`; in the class body it gives `Time`.
- `const concern = extend(Acc, Concern); concern.included(null, function () {})`, the spelling of `examples/conduit/app/controllers/concerns/authentication.ts:61-63`, is typed as nothing (`hooksOf`).
- An expression-bodied hook, `[included]: (base) => base.hasMany("users")`, is typed as nothing.
- `export default defineModule({...})`, `defineModule({...}) as Y`, `defineModule({...} satisfies X)` and `(base as any).hasMany("users")` inside the hook are typed as nothing.
- `include(Post, Acc)` written in a file other than the model's types nothing on `Post`: `readIncludedCalls` reads only the class's own file.
- Any `import(...)` type in a scope parameter's type makes it `unknown`; a package specifier could be kept and a relative one rebased onto the model's directory.
- `base.scope("by", function <T extends User>(u: T) {...})` is written as `(u: T)` with no `T` in scope.
- Every derived scope returns a relation, but a scope body may return something else: `firstPage`, `lastPage`, `pageBefore`, `pageAfter`, `pageCreatedSince` and `pageUpdatedSince` in `examples/chat/app/models/message/pagination.ts` return a page. `examples/chat/app/models/message.ts` declares the first two and `pageUpdatedSince` by hand; the other three are typed as a relation. Rails returns whatever the body returns when it is not `nil` or `false` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/scoping/named.rb:154-188`).
- A scope parameter type the concern exports with `export { Opt }` becomes `unknown` (`qualifiedType`); `export interface Opt` gives `import("...").Opt`.

## Acceptance criteria

- `serialize` and a literal skip list in an `included` hook type the column as the same statement in the class body does, in `trails-tsc` and the editor plugin.
- An `include(Post, Acc)` in another file of the program types the hook's macros on `Post`.
- Every hook spelling above types its macros on the including model.
- An `import(...)` type is written with a specifier the model file resolves to the same file.
- A type parameter of the scope function itself is never written as an unresolved name.
- A scope whose body returns a non-relation is typed by what the body returns, and the three hand-written page scopes in `examples/chat/app/models/message.ts` are deleted.
- A type exported by an `export { Opt }` or `export { Opt as Other }` clause is written as an `import(...)` of the exported name.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
