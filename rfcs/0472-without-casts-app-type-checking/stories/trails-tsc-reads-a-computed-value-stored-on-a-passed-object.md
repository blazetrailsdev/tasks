---
title: "trails-tsc reads a computed value stored on a passed object"
status: in-progress
updated: 2026-12-31
rfc: "0472-without-casts-app-type-checking"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: trails#12098
claim: "2026-12-31T00:29:59Z"
assignee: "an-included-hooks-skip-list-leaves-unrelated-models-exact"
blocked-by: null
closed-reason: null
---

## Context

A function in another file that only reads a `skipTimeZoneConversionForAttributes` list still makes an object it was passed count as holding the list, so the datetime column is `TimeWithZone | Time` where it was `TimeWithZone` before trails#12081. The last review of that PR called this merge-blocking, and it merged before the fix was pushed. The caller is `const b: any = { errors: [] }; f(Post.x, b); b.errors.push("a");`, with `x` the list. Two causes, both on `main` at `eecb2b7e7b`:

- `calledFunctions` (`packages/activerecord-cli/lib/type-virtualization/module-links.ts:503`) resolves a receiver with `classNamed`, which returns nothing for `this`. So `static r(z) { return z.join(); } static f(q, o) { o.n = this.r(q); }` flags `Post`.
- `isGiven` in `isChangedLater` (`packages/activerecord-cli/lib/type-virtualization/walker.ts:911`) does not ask whether the assigned value is a primitive. `o.n = q == null`, `!q`, `!!q`, `typeof q`, `q ? "on" : "off"`, `"n: " + q` and a template with `q` all flag `Post`.

Rails reads the list at `vendor/rails/v8.1.4.1/activerecord/lib/active_record/attribute_methods/time_zone_conversion.rb:83-88`.

This patch fixes both. The `heirs` part is needed: without it, a subclass that overrides `r` with a method returning the list is typed too narrowly.

```diff
diff --git a/packages/activerecord-cli/lib/type-virtualization/module-links.ts b/packages/activerecord-cli/lib/type-virtualization/module-links.ts
index 687da38c36..da22196dfa 100644
--- a/packages/activerecord-cli/lib/type-virtualization/module-links.ts
+++ b/packages/activerecord-cli/lib/type-virtualization/module-links.ts
@@ -500,8 +500,14 @@ export function calledFunctions(call: ts.CallExpression, link: Link): ts.Functio
     found = bound.filter((n) => ts.isSourceFile(scopeOf(n))).map(({ parent }) => parent);
   } else if (name === callee) found = [bindingOf(name)?.parent];
   else {
-    const cls = classNamed(unwrapped((callee as ts.PropertyAccessExpression).expression), link);
-    found = [cls && staticNamed(ancestorsOf(cls, link), name.text)];
+    const holder = unwrapped((callee as ts.PropertyAccessExpression).expression);
+    const isThis = holder.kind === ts.SyntaxKind.ThisKeyword;
+    const cls = isThis ? staticClass(holder) : classNamed(holder, link);
+    const files = isThis ? link.sources.filter(({ text }) => text.includes(name.text)) : [];
+    const statements = files.flatMap(({ sourceFile }) => [...sourceFile.statements]);
+    const heirs = statements.filter(ts.isClassDeclaration).map((heir) => ancestorsOf(heir, link));
+    const receivers = cls ? [ancestorsOf(cls, link), ...heirs.filter((line) => line.has(cls))] : [];
+    found = receivers.map((classes) => staticNamed(classes, name.text));
   }
   return found.flatMap((node) => {
     const { initializer } = (node ?? {}) as Partial<ts.VariableDeclaration>;
diff --git a/packages/activerecord-cli/lib/type-virtualization/walker.ts b/packages/activerecord-cli/lib/type-virtualization/walker.ts
index c1bf86bc11..8e7e6d4cc2 100644
--- a/packages/activerecord-cli/lib/type-virtualization/walker.ts
+++ b/packages/activerecord-cli/lib/type-virtualization/walker.ts
@@ -908,7 +908,8 @@ function isChangedLater(
     return nodesIn(fn).some((node) => {
       if (!ts.isBinaryExpression(node) || !isWritten(node.left))
         return held.has(key) && node === fn.parameters[i];
-      return isHeld(node.right) && namesIn(nodesIn(node.left)).some((n) => heldKey(n) === key);
+      if (!isHeld(node.right) || isReadOnly(node.right)) return false;
+      return namesIn(nodesIn(node.left)).some((n) => heldKey(n) === key);
     });
   };
   const isPassedHeld = (node: ts.Node): boolean => {
```

Two forms stay too wide after the patch: `o.n = q && 1`, and `const t: any = {}; t.l = q; o.n = t.l.join()` (or `.includes`), because `isBuiltIn` trusts only a parameter as the receiver.

## Acceptance criteria

- Each form above, the last two included, leaves the column `TimeWithZone` in `trails-tsc` and the editor plugin.
- `static passes(l) { return this.has(l); }`, called as `Kept.passes(Post.x).push("a")` where `Kept` overrides `has` to return its argument, still types the column `TimeWithZone | Time`.
- Each has a case in `packages/activerecord-cli/test/type-virtualization/transitive-extends-walker.trails.test.ts`.
