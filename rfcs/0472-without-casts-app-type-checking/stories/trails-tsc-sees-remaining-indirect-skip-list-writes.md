---
title: "trails-tsc-sees-remaining-indirect-skip-list-writes"
status: draft
updated: 2026-12-30
rfc: "0472-without-casts-app-type-checking"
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

`readSkipListWrites` (`packages/activerecord-cli/lib/type-virtualization/walker.ts`) finds the writes that change a model's `skipTimeZoneConversionForAttributes`, which Rails reads at run time (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`). After trails#12063 these are still missed, so the datetime columns stay `TimeWithZone`:

- `Object.defineProperties(Post, { skipTimeZoneConversionForAttributes: { value: [...] } })` (`readDefinedList` handles only `defineProperty` and `Reflect.set`).
- `Post[K] = [...]` where the `const K` is imported (`literalText` reads same-file constants only).
- `Object.assign(Post, attrs)` where only a package's `.d.ts` says that `attrs` has the key.
- An in-place change to an exported `const` list through three namespace forms (`isImported` in `module-links.ts` accepts only `ns.name` where `ns` is a direct `import * as`): `const { LIST: l } = ls; l.push(...)`, `ls["LIST"].push(...)`, and `export * as lists from "./lists.js"` in a barrel followed by `lists.LIST.push(...)`.
- A list passed to a class's static method declared in another file (`importedNodes` in `module-links.ts` does not follow an import into a class declaration).

One case is flagged though nothing writes it: with `export function clear(a: any, k: any) { k.skipTimeZoneConversionForAttributes = []; log(a); }` in one file and `clear(User, Post)` in another, `User` is typed `TimeWithZone | Time` too. `add` (inside `readSkipListWrites`) counts every model in the linked statements, while `isChangedLater` matches a list argument to its parameter by position. `trails-tsc-narrows-skip-time-zone-list-flags` covers only a function declared in the same file.

## Acceptance criteria

- Each write or change above types the model's datetime columns `TimeWithZone | Time` in `trails-tsc` and the editor plugin, with a case each in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
- A static method that only reads the list changes no column.
- `clear(User, Post)` with an imported `clear` flags only the models whose parameter `clear` writes.
