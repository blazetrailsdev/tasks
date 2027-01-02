---
title: "increment! and decrement! save a wrong number on a decimal column"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: records-and-queries
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 70
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

**`increment!` / `decrement!` save a wrong number on a decimal column.**
`packages/activerecord/lib/persistence.ts:436` is
`(this.get(attribute) as number) + by.valueOf()`. A decimal reads as a
`BigDecimal`, so JS `+` joins text. On SQLite, with `numeric_data.bank_balance`
at 1.50:

| call                             | trails | Rails |
| -------------------------------- | ------ | ----- |
| `increment("bank_balance", 1)`   | 1.51   | 2.5   |
| `increment("bank_balance", 0.5)` | 1.5    | 2.0   |
| `decrement("bank_balance", 1)`   | 1.5    | 0.5   |

The bang forms save the same wrong value. Rails adds with the attribute's own
`+` (`vendor/rails/v8.1.4.1/activerecord/lib/active_record/persistence.rb:659`,
`self[attribute] += by`) and subtracts with its own `-` (`:678`).

Found in the last review of trails#12027. The fix was written and its tests
passed on SQLite, but the PR merged before it was pushed. The parity gates had
not finished on it. The patch, on top of trails#12027:

```diff
diff --git a/packages/activerecord/lib/persistence.ts b/packages/activerecord/lib/persistence.ts
index 21e6bf6462..e919047369 100644
--- a/packages/activerecord/lib/persistence.ts
+++ b/packages/activerecord/lib/persistence.ts
@@ -1,4 +1,4 @@
-import type { Float } from "@blazetrails/ruby-compat/numeric";
+import { numericMinus, numericPlus, type Float } from "@blazetrails/ruby-compat/numeric";
 import { isPlainObject } from "@blazetrails/activesupport";
 import {
   type CounterCacheTouchOption,
@@ -433,7 +433,7 @@ export function increment<T extends AttributeIO>(
   by: number | Float = 1,
 ): T {
   if (!rtest(this.get(attribute))) this.set(attribute, 0);
-  this.set(attribute, (this.get(attribute) as number) + by.valueOf());
+  this.set(attribute, numericPlus(this.get(attribute), by));
   return this;
 }

@@ -465,8 +465,8 @@ export async function incrementBang<T extends CounterBangRecord>(

   this.increment(attribute, by);
   const inDatabase = rbFSend(this, `${attribute}InDatabase`);
-  const change =
-    (rbFSend(this, attribute) as number) - (rtest(inDatabase) ? (inDatabase as number) : 0);
+  const change = numericMinus(rbFSend(this, attribute), rtest(inDatabase) ? inDatabase : 0) as
+    number | Float;
   await this.constructor.updateCounters(this.id, { [attribute]: change, touch: options.touch });
   rbFSend(this, `clear${attribute.charAt(0).toUpperCase()}${attribute.slice(1)}Change`);
   return this;
diff --git a/packages/activerecord/test/cases/persistence.trails.test.ts b/packages/activerecord/test/cases/persistence.trails.test.ts
index bb0326d85b..c4a63ecebb 100644
--- a/packages/activerecord/test/cases/persistence.trails.test.ts
+++ b/packages/activerecord/test/cases/persistence.trails.test.ts
@@ -12,6 +12,7 @@ import { Topic as CanonicalTopic } from "../models/topic.js";
 import { Developer as CanonicalDeveloper } from "../models/developer.js";
 import { Item as CanonicalItem } from "../models/item.js";
 import { ClothingItem } from "../models/clothing-item.js";
+import { NumericData } from "../models/numeric-data.js";
 import { Minimalistic } from "../models/minimalistic.js";
 import { Minivan } from "../models/minivan.js";
 import { Aircraft } from "../models/aircraft.js";
@@ -466,3 +467,31 @@ describe("PersistenceTest (trails)", () => {
     expect((await Comment.find(created.id)).post_id).toBe(post!.id);
   });
 });
+
+describe("PersistenceTest (trails)", () => {
+  fixtures([]);
+
+  it("increment and decrement add to a decimal as a number", async () => {
+    const record = await NumericData.create({ bank_balance: "1.50" });
+    const balance = () => record.bank_balance!.toString("F");
+
+    expect(record.increment("bank_balance", 1) && balance()).toBe("2.5");
+    expect(record.increment("bank_balance", 0.5) && balance()).toBe("3.0");
+    expect(record.decrement("bank_balance", 2) && balance()).toBe("1.0");
+  });
+
+  it("incrementBang and decrementBang save a decimal's sum", async () => {
+    const { id } = await NumericData.create({
+      bank_balance: "1.50",
+      big_bank_balance: "1234567890123.45",
+    });
+    const saved = async () => (await NumericData.find(id)) as NumericData;
+
+    await (await saved()).incrementBang("bank_balance", 0.5);
+    expect((await saved()).bank_balance!.toString("F")).toBe("2.0");
+    await (await saved()).decrementBang("bank_balance", 1);
+    expect((await saved()).bank_balance!.toString("F")).toBe("1.0");
+    await (await saved()).incrementBang("big_bank_balance");
+    expect((await saved()).big_bank_balance!.toString("F")).toBe("1234567890124.45");
+  });
+});
```

One line on the same path is still not as Rails has it. `_incrementAttribute`
(`packages/activerecord/lib/relation.ts:1986`) takes `Math.abs(value)`, which
turns a `BigDecimal` change into a JS float; Rails calls `value.abs`
(`vendor/rails/v8.1.4.1/activerecord/lib/active_record/relation.rb`,
`_increment_attribute`). ruby-compat's `numericAbs` raises `NoMethodError` for a
`BigDecimal`, which has its own `abs()` (`packages/ruby-compat/lib/big-decimal.ts:276`).

## Acceptance criteria

- `increment`, `decrement`, `incrementBang` and `decrementBang` give the Rails
  value on a decimal column, by an Integer and by a Float, and the bang forms
  save it. The tests in the patch fail on the old code.
- `_incrementAttribute` keeps a `BigDecimal` change exact.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Reproduced by running it. Where this note and the text above disagree, this note is current.

`increment("bank_balance", 1)` on `1.50` answers `1.51`, and `decrementBang` saves `1.5` where Rails saves `0.5`.
