---
title: "Schema surface: precision of pre-7.0 timestamps, and the block of a statement it cannot expand"
status: in-progress
updated: 2026-12-27
rfc: "0263-app-parity-for-rails-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 35
priority: null
pr: trails#11919
claim: "2026-12-27T03:18:51Z"
assignee: "gem-registry-lists-vitest-matchers-spec-gems"
blocked-by: null
closed-reason: null
---

## Context

Two defects in `packages/app-parity/lib/schema.ts`, merged with trails#11880, make the `schema` surface report wrong results. Both came out of the last review, after which the PR merged.

1. **`t.timestamps` before Schema 7.0.** The `timestamps` arm of `addTableStatement` leaves precision to `addColumn`, which only defaults it from 7.0 on. Rails sets `precision: 6` in `timestamps` itself (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/connection_adapters/abstract/schema_definitions.rb:525`), and `V6_1`'s and `V6_0`'s `options[:precision] ||= nil` in `column` keeps it (`migration/compatibility.rb:186`). Only `V5_2` and older set it to nil first (`migration/compatibility.rb:288`). So `Schema[6.0]` and `Schema[6.1]` with `t.timestamps` report a false mismatch against a port at 6.
2. **The block of a statement it cannot expand.** `addOther` ignores `statement.body`, so `create_table(NAME) do |t| ... end` and `change_table "x" do |t| ... end` match on name and options alone, and different columns count as ported.

Do NOT give `t.timestamp "x"` a default precision of 6. The review also suggested that, from the `"timestamp" == name ? :datetime` alias (`abstract/schema_definitions.rb:593`), but MySQL and PostgreSQL both override `aliased_types` to return the fallback (`connection_adapters/mysql/schema_definitions.rb:102`, `connection_adapters/postgresql/schema_definitions.rb:276`), so there an omitted precision is nil, as the code reads it now.

## Acceptance criteria

- [ ] `t.timestamps` without `precision` reads as 6 for a schema version of 6.0 or later, and as none for 5.2 and older.
- [ ] The statements in the block of a statement listed through `addOther` are items of their own, under its name.
- [ ] `t.timestamp "x"` still equals `t.timestamp "x", precision: nil`.
- [ ] A test covers each, and the first two fail on the current code.

## Tested patch

Applied to the merged head of trails#11880, `packages/app-parity/test/cli.test.ts` passed 30/30 with it, and both changed tests failed without it. It also contains the fix for `schema-compare-lists-array-column-arguments` (the `isRead` hunk), so do the two together.

```diff
diff --git a/packages/app-parity/lib/schema.ts b/packages/app-parity/lib/schema.ts
index 7631a2d301..3a31f5f2e5 100644
--- a/packages/app-parity/lib/schema.ts
+++ b/packages/app-parity/lib/schema.ts
@@ -87,7 +87,7 @@ export function isInflected(statements: readonly SchemaStatement[]): boolean {

 export function schemaItems(schema: SchemaDefinition, inflector: Inflector): SchemaItem[] {
   const items: SchemaItem[] = [];
-  const hasDatetimePrecision = parseFloat(schema.schemaVersion ?? CURRENT_VERSION) >= 7;
+  const version = parseFloat(schema.schemaVersion ?? CURRENT_VERSION);

   const add = (name: string, line: number, options: Options): void => {
     items.push({ name, line, options: comparable(options) });
@@ -118,7 +118,7 @@ export function schemaItems(schema: SchemaDefinition, inflector: Inflector): Sch
   ): void => {
     const { index, ...rest } = options;
     const typeName = /^\w+$/.test(type) ? snakeToCamel(type) : type;
-    if (type === "datetime" && rest.precision === undefined && hasDatetimePrecision) {
+    if (type === "datetime" && rest.precision === undefined && version >= 7) {
       rest.precision = 6;
     }
     add(`${table}.${column}`, line, {
@@ -160,17 +160,17 @@ export function schemaItems(schema: SchemaDefinition, inflector: Inflector): Sch
     }
     const [[subject, ...rest], { name: _name, ...options }] = splitOptions(statement.args);
     const label = typeof subject === "string" ? subject : JSON.stringify(subject ?? null);
-    add(`${prefix}${snakeToCamel(statement.call)} ${label}`, line, {
-      ...options,
-      ...(rest.length > 0 ? { arguments: rest } : {}),
-    });
+    const name = `${prefix}${snakeToCamel(statement.call)} ${label}`;
+    add(name, line, { ...options, ...(rest.length > 0 ? { arguments: rest } : {}) });
+    for (const inner of statement.body ?? []) addTableStatement(name, inner.line ?? line, inner);
   };

   const addTableStatement = (table: string, line: number, statement: SchemaStatement): void => {
     const [args, options] = splitOptions(statement.args);
     const names = args.filter((a) => typeof a === "string");
-    const isRead = args.length > 0 && args.every(isLiteral);
     const call = statement.call === null ? null : snakeToCamel(statement.call);
+    const isRead =
+      args.length > 0 && (call === "index" ? isLiteral(args[0]) : names.length === args.length);
     switch (isRead || call === "timestamps" ? call : null) {
       case "index":
         return addIndex(table, line, args[0], options);
@@ -178,7 +178,8 @@ export function schemaItems(schema: SchemaDefinition, inflector: Inflector): Sch
         return addForeignKey(table, line, String(args[0]), options);
       case "timestamps":
         for (const column of ["created_at", "updated_at"]) {
-          addColumn(table, line, column, "datetime", { null: false, ...options });
+          const precision = version >= 6 ? { precision: 6 } : {};
+          addColumn(table, line, column, "datetime", { null: false, ...precision, ...options });
         }
         return;
       case "references":
diff --git a/packages/app-parity/test/cli.test.ts b/packages/app-parity/test/cli.test.ts
index 679fb5d83c..f324196f8f 100644
--- a/packages/app-parity/test/cli.test.ts
+++ b/packages/app-parity/test/cli.test.ts
@@ -469,6 +469,21 @@ describe.runIf(hasRuby)("compareSchema", () => {
     expect(open(await compare(rails, port, { ruby }))).toEqual([]);
   });

+  it("gives timestamps a precision from 6.0 on, and a timestamp column none", async () => {
+    const rails = `create_table("a") { |t| t.timestamps; t.timestamp "x" }`;
+    const port = `await ctx.createTable("a", {}, (t) => {
+         t.timestamps();
+         t.timestamp("x", { precision: null });
+       });`;
+    const at = (version: string) =>
+      compare(rails, port, { ruby: RUBY.replace("8.0", version) }).then(open);
+    expect(await at("6.0")).toEqual([]);
+    expect(await at("5.2")).toEqual([
+      "a.created_at: precision: none → 6",
+      "a.updated_at: precision: none → 6",
+    ]);
+  });
+
   it("keeps an option whose false or nil means something", async () => {
     const result = await compare(
       `create_table "a", id: :integer, default: nil do |t|
@@ -536,6 +551,15 @@ describe.runIf(hasRuby)("compareSchema", () => {
       'a references {"$code":"NAME"}: missing',
       "addIndex a: missing",
     ]);
+    const nested = `create_table(NAME) { |t| t.string ["x", "y"]; t.references ["o"] }
+       change_table("b") { |t| t.string "x" }`;
+    const changed = `await ctx.changeTable("b", (t) => { t.text("x"); });`;
+    expect(open(await compare(nested, changed))).toEqual([
+      'createTable {"$code":"NAME"}: missing',
+      'createTable {"$code":"NAME"} string ["x","y"]: missing',
+      'createTable {"$code":"NAME"} references ["o"]: missing',
+      'changeTable b.x: type: "string" → "text"',
+    ]);
   });

   it("does not read the port when the level is disabled or it has no schema", async () => {
```
