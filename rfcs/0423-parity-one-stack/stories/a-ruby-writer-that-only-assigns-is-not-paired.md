---
title: "A Ruby writer that only assigns is not paired with its set accessor"
status: in-progress
updated: 2026-12-28
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 65
priority: null
pr: trails#11989
claim: "2026-12-28T14:20:17Z"
assignee: "a-ruby-writer-that-only-assigns-is-not-paired"
blocked-by: null
closed-reason: null
---

## Context

The last review round of trails#11967 found two gaps. The fix was written and tested, but the PR merged at `358feefc1f` before it was pushed, so main has neither.

- `packages/parity/lib/api-compare/extract-ruby-api.rb:3211` omits `skeleton` when it is empty, so a writer that only assigns (`def default_separator=`, `vendor/i18n/v1.14.8/lib/i18n/config.rb`) has none. `compare.ts` then writes no row for it, and `refuseWriterPair` returns early, so it is not in `unpairedWriters` either. An arm the port's `set x` adds is not seen, and `@inventedArm` there is refused as "declaration not compared".
- `packages/parity/lib/api-compare/audit-cross-file-calls.ts` looks definitions up by `tsName`, which pools a getter with its setter.

`bodyDigest` tells a `def x=` from an `attr_writer`. With the patch below, a full `pnpm parity:api --calls` gave 23604 skeleton pairs (from 23536), 244 `tsWriter` rows (from 182) and 16 unpaired writers (from 13). Call mismatches (28) and argument mismatches (134) did not move, and none of the new pairs has an invented control arm. Typecheck and the three touched suites passed. The full `parity:changed --full` run had not finished.

The test helper `method()` in `compare-writer-accessor.test.ts` defaults `skeleton: []`, which the Ruby extractor never writes. The new case has to pass `skeleton: undefined`.

The finished patch, against `358feefc1f`:

```diff
diff --git a/packages/actionpack/test/action-dispatch/http/mime-type.trails.test.ts b/packages/actionpack/test/action-dispatch/http/mime-type.trails.test.ts
index 3d56f8398e..c6b59bd4e4 100644
--- a/packages/actionpack/test/action-dispatch/http/mime-type.trails.test.ts
+++ b/packages/actionpack/test/action-dispatch/http/mime-type.trails.test.ts
@@ -1,3 +1,4 @@
+import { StringInquirer } from "@blazetrails/activesupport";
 import { afterEach, describe, expect, it } from "vitest";
 import { Base, LookupContext, Template, TseHandler } from "@blazetrails/actionview";
 import { FixtureResolver } from "@blazetrails/actionview/testing/resolvers";
@@ -56,12 +57,7 @@ describe("Mime::Type.lookup_by_extension", () => {
   it("reads EXTENSION_LOOKUP with no leading-dot normalization (mime_type.rb:175-177)", () => {
     expect(MimeType.lookupByExtension("html")).toBe(Mime.get(":html")!);
     expect(MimeType.lookupByExtension(".html")).toBeUndefined();
-    class Extension {
-      toS() {
-        return "html";
-      }
-    }
-    expect(MimeType.lookupByExtension(new Extension())).toBe(Mime.get(":html")!);
+    expect(MimeType.lookupByExtension(new StringInquirer("html"))).toBe(Mime.get(":html")!);
   });
 });

diff --git a/packages/parity/lib/api-compare/audit-cross-file-calls.ts b/packages/parity/lib/api-compare/audit-cross-file-calls.ts
index cf2917e365..e8f7d760a7 100644
--- a/packages/parity/lib/api-compare/audit-cross-file-calls.ts
+++ b/packages/parity/lib/api-compare/audit-cross-file-calls.ts
@@ -4,8 +4,10 @@ import * as path from "path";
 import { OUTPUT_DIR } from "./config.js";
 import { jsEnumerableAliases } from "./enumerable-idioms.js";
 import {
+  bodyNameOf,
   buildIncludeGraph,
   includeGraphEntities,
+  tsBodyName,
   type GraphEntity,
   type IncludeGraph,
 } from "./include-graph.js";
@@ -14,7 +16,7 @@ import {
 // keep in step if that threshold ever moves.
 const DELEGATION_MAX_CALLS = 3;

-export type Method = { name: string; file?: string; calls?: string[] };
+export type Method = { name: string; writer?: boolean; file?: string; calls?: string[] };
 export type Entity = {
   name: string;
   file: string;
@@ -39,6 +41,7 @@ export type Mismatch = {
   package: string;
   tsFile: string;
   tsName: string;
+  tsWriter?: true;
   rubyFile: string;
   rubyName: string;
   missing: string[];
@@ -50,6 +53,7 @@ export type Row = {
   package: string;
   tsFile: string;
   tsName: string;
+  tsWriter?: true;
   rubyFile: string;
   call: string;
   bucket: Bucket;
@@ -108,7 +112,7 @@ export function buildPackageIndex(
   for (const entity of entities) {
     for (const method of [...entity.instanceMethods, ...entity.classMethods]) {
       record({
-        name: method.name,
+        name: tsBodyName(method.name, method.writer === true),
         owner: `${entity.file}:${entity.name}`,
         file: method.file ?? entity.file,
         calls: new Set(method.calls ?? []),
@@ -225,7 +229,7 @@ export function sameNameGraphRows(
     const owners = new Set(
       reachableEntities(row.tsFile, index, delegation).flatMap(([e]) => ownersOf(e)),
     );
-    return (index.definitionsByName.get(row.tsName) ?? []).some(
+    return (index.definitionsByName.get(bodyNameOf(row)) ?? []).some(
       (d) => owners.has(d.owner) && candidates.some((c) => d.calls.has(c)),
     );
   });
@@ -237,7 +241,7 @@ export function classifyRow(
   index: PackageIndex,
 ): { bucket: Bucket; resolvedIn?: string } {
   const candidates = candidateNames(call);
-  const definitions = index.definitionsByName.get(mismatch.tsName) ?? [];
+  const definitions = index.definitionsByName.get(bodyNameOf(mismatch)) ?? [];
   const makesCall = definitions.filter((d) => candidates.some((c) => d.calls.has(c)));
   if (makesCall.length === 0) {
     const own = definitions.filter((d) => d.file === mismatch.tsFile);
@@ -272,6 +276,7 @@ export function classify(mismatches: Mismatch[], indexes: Map<string, PackageInd
         package: mismatch.package,
         tsFile: mismatch.tsFile,
         tsName: mismatch.tsName,
+        tsWriter: mismatch.tsWriter,
         rubyFile: mismatch.rubyFile,
         call,
         bucket,
@@ -341,7 +346,7 @@ async function main(): Promise<void> {
     ).length,
     resolvableAnywhereByName: resolvable.length,
     resolvableForwardersAboveDelegationCap: resolvable.filter((r) =>
-      (indexes.get(r.package)!.definitionsByName.get(r.tsName) ?? [])
+      (indexes.get(r.package)!.definitionsByName.get(bodyNameOf(r)) ?? [])
         .filter((d) => d.file === r.tsFile)
         .some((d) => d.calls.has(r.tsName) && d.calls.size > DELEGATION_MAX_CALLS),
     ).length,
@@ -349,7 +354,7 @@ async function main(): Promise<void> {
       (r) => includeGraphOwners(r.tsFile, indexes.get(r.package)!).size === 0,
     ).length,
     rowsWithNoDefinition: rows.filter(
-      (r) => (indexes.get(r.package)!.definitionsByName.get(r.tsName) ?? []).length === 0,
+      (r) => (indexes.get(r.package)!.definitionsByName.get(bodyNameOf(r)) ?? []).length === 0,
     ).length,
     byBucket: Object.fromEntries(tally(crossFile, (r) => r.bucket)),
     allRowsByBucket: Object.fromEntries(tally(rows, (r) => r.bucket)),
diff --git a/packages/parity/lib/api-compare/compare.ts b/packages/parity/lib/api-compare/compare.ts
index 113007bde7..7136b3e279 100644
--- a/packages/parity/lib/api-compare/compare.ts
+++ b/packages/parity/lib/api-compare/compare.ts
@@ -3050,7 +3050,7 @@ export function staleCallTags(
   const out: StaleCallTag[] = [];
   for (const [tsFile, byName] of tagsByFileName) {
     for (const [bodyName, byClass] of byName) {
-      const { tsName, ...tsWriter } = tsMemberOf(bodyName);
+      const member = tsMemberOf(bodyName);
       for (const [tsClass, calls] of byClass) {
         const anyOwner = tsClass === "" ? usedForAnyOwner(used, tsFile, bodyName) : undefined;
         const hit =
@@ -3058,9 +3058,9 @@ export function staleCallTags(
           used.get(callTagKey(tsFile, tsClass, bodyName)) ??
           used.get(callTagKey(tsFile, "*", bodyName));
         if (hit === undefined) continue;
-        const tsDeclFile = declFileFor(declFileByFileNameOwner, tsFile, tsName, tsClass);
+        const tsDeclFile = declFileFor(declFileByFileNameOwner, tsFile, member.tsName, tsClass);
         for (const call of calls.keys()) {
-          if (!hit.has(call)) out.push({ tsFile, tsClass, tsDeclFile, tsName, ...tsWriter, call });
+          if (!hit.has(call)) out.push({ tsFile, tsClass, tsDeclFile, ...member, call });
         }
       }
     }
@@ -3092,9 +3092,9 @@ export function uncomparedCallTags(
   const candidates = new Map<string, StaleCallTag[]>();
   for (const [tsFile, byName] of tagsByFileName) {
     for (const [bodyName, byClass] of byName) {
-      const { tsName, ...tsWriter } = tsMemberOf(bodyName);
+      const member = tsMemberOf(bodyName);
       for (const [tsClass, calls] of byClass) {
-        const tsDeclFile = declFileFor(declFileByFileNameOwner, tsFile, tsName, tsClass);
+        const tsDeclFile = declFileFor(declFileByFileNameOwner, tsFile, member.tsName, tsClass);
         const anyOwner = tsClass === "" ? usedForAnyOwner(used, tsFile, bodyName) : undefined;
         const hit =
           anyOwner ??
@@ -3110,14 +3110,7 @@ export function uncomparedCallTags(
         if (candidates.has(key)) continue;
         candidates.set(
           key,
-          [...calls.keys()].map((call) => ({
-            tsFile,
-            tsClass,
-            tsDeclFile,
-            tsName,
-            ...tsWriter,
-            call,
-          })),
+          [...calls.keys()].map((call) => ({ tsFile, tsClass, tsDeclFile, ...member, call })),
         );
       }
     }
@@ -5939,14 +5932,14 @@ function compareUnder(
           ) {
             rubyCallArgsByOwnerName.set(rubyBodyKey(item.fqn, rmLevel, rm.name), rm.callArgs);
           }
-          if (
-            rm.skeleton &&
-            !rubySkeletonByOwnerName.has(rubyBodyKey(item.fqn, rmLevel, rm.name))
-          ) {
-            rubySkeletonByOwnerName.set(rubyBodyKey(item.fqn, rmLevel, rm.name), rm.skeleton);
+          const skeleton =
+            rm.skeleton ??
+            (rm.bodyDigest !== undefined && RUBY_WRITER_NAME.test(rm.name) ? [] : undefined);
+          if (skeleton && !rubySkeletonByOwnerName.has(rubyBodyKey(item.fqn, rmLevel, rm.name))) {
+            rubySkeletonByOwnerName.set(rubyBodyKey(item.fqn, rmLevel, rm.name), skeleton);
           }
-          if (rm.skeleton && !rubySkeletonByName.has(rm.name)) {
-            rubySkeletonByName.set(rm.name, rm.skeleton);
+          if (skeleton && !rubySkeletonByName.has(rm.name)) {
+            rubySkeletonByName.set(rm.name, skeleton);
           }
           if (rm.callArgs && !rubyCallArgsByName.has(rm.name)) {
             rubyCallArgsByName.set(rm.name, rm.callArgs);
diff --git a/packages/parity/test/api-compare/audit-cross-file-calls.test.ts b/packages/parity/test/api-compare/audit-cross-file-calls.test.ts
index e3ef4dc1a7..605e4ad86c 100644
--- a/packages/parity/test/api-compare/audit-cross-file-calls.test.ts
+++ b/packages/parity/test/api-compare/audit-cross-file-calls.test.ts
@@ -17,7 +17,7 @@ import {
 function entity(
   name: string,
   file: string,
-  methods: { name: string; calls?: string[] }[],
+  methods: { name: string; writer?: boolean; calls?: string[] }[],
   edges: {
     includes?: string[];
     extends?: string[];
@@ -51,6 +51,18 @@ describe("candidateNames", () => {
   });
 });

+describe("classifyRow over a get/set pair", () => {
+  it("does not bucket a setter's row by its getter's calls", () => {
+    const pair = [
+      { name: "x", calls: ["load"] },
+      { name: "x", writer: true },
+    ];
+    const index = buildPackageIndex([entity("A", "a.ts", pair)]);
+    const row = { ...mismatch("a.ts", "x"), tsWriter: true as const };
+    expect(classifyRow(row, "load → load", index).bucket).toBe("unported");
+  });
+});
+
 describe("includeGraphOwners", () => {
   it("walks includes and extends transitively", () => {
     const index = buildPackageIndex([
diff --git a/packages/parity/test/api-compare/compare-writer-accessor.test.ts b/packages/parity/test/api-compare/compare-writer-accessor.test.ts
index 8e2e2d08f7..602cfe6dec 100644
--- a/packages/parity/test/api-compare/compare-writer-accessor.test.ts
+++ b/packages/parity/test/api-compare/compare-writer-accessor.test.ts
@@ -173,6 +173,16 @@ describe("compare.ts --calls over a get/set pair", () => {
     });
   });

+  it("pairs a Ruby writer that only assigns, and leaves an attr_writer out", () => {
+    const bare = { params: VALUE, calls: undefined, skeleton: undefined };
+    const invented = setter({ skeleton: ["if"], inventedArms: ["if"] });
+    const { arms } = compare(
+      [method("owner=", { ...bare, bodyDigest: "d" }), method("size=", bare)],
+      [invented, { ...invented, name: "size" }],
+    );
+    expect(arms.skeletons).toMatchObject([{ rubyName: "owner=", ruby: [], inventedArms: ["if"] }]);
+  });
+
   it("reports a stale receipt on the half it is written on", () => {
     const { calls } = compare(RUBY, [
       GETTER,
```

## Acceptance criteria

- A Ruby `x=` with a `def` body and no call or branch, ported as `set x`, is a pair in `call-skeletons.json`, or is in `unpairedWriters` with its reason. An `attr_writer` is in neither.
- `@inventedArm` on such an accessor is read, not refused.
- `audit-cross-file-calls.ts` keys getter and setter definitions apart.
- A test in `compare-writer-accessor.test.ts` and one in `audit-cross-file-calls.test.ts` fail without the change.
