---
title: "devise-passwordless: public types for its model module"
status: in-progress
updated: 2026-12-30
rfc: "0424-devise-gallery-example"
cluster: null
packages: ["devise-passwordless"]
deps: []
deps-rfc: []
est-loc: 170
priority: null
pr: trails#12091
claim: "2026-12-30T21:48:37Z"
assignee: "devise-passwordless-module-has-public-types"
blocked-by: null
closed-reason: null
---

## Context

`devise-extension-modules-have-public-types` covers devise-invitable, devise-passwordless and
devise-security. The three together came to about 1,120 changed lines, over that story's 1,000
ceiling, so its PR types devise-invitable and devise-security and this story keeps the rest.

`packages/devise-passwordless/lib/models/magic-link-authenticatable.ts:24-35` keeps the class
members in private interfaces, and
`packages/devise-passwordless/test/dummy/app/models/application-record.ts:6-16` repeats
members of Devise's modules by hand. `afterMagicLinkSentPathFor`
(`packages/devise-passwordless/lib/monkeypatch.ts:9-15`) and the views' `magicLinkPath`
(`lib/namespaces.ts`) already have types. A controller's `magicLinkPath` and `magicLinkUrl` do
not.

The Ruby is `lib/devise/models/magic_link_authenticatable.rb` of the vendored
devise-passwordless.

This patch was written and passed `pnpm typecheck`, `pnpm test:types`, and the package's generator and
tokenizer tests; its system tests were not run. The module's `password` is a reader only, so a model that also has
`databaseAuthenticatable` redeclares `password: string | null` in its own interface.

```diff
diff --git a/packages/devise-passwordless/dx-tests/models.test-d.ts b/packages/devise-passwordless/dx-tests/models.test-d.ts
new file mode 100644
index 0000000000..708e2402df
--- /dev/null
+++ b/packages/devise-passwordless/dx-tests/models.test-d.ts
@@ -0,0 +1,83 @@
+import type { Base as ViewBase } from "@blazetrails/actionview";
+import { ActionController } from "@blazetrails/actionpack";
+import { Base } from "@blazetrails/activerecord";
+import type { Included } from "@blazetrails/activesupport";
+import type { Devise } from "@blazetrails/devise";
+import type {} from "@blazetrails/devise-passwordless";
+import type { MagicLinkAuthenticatable } from "@blazetrails/devise-passwordless/models/magic-link-authenticatable.js";
+import { describe, expectTypeOf, it } from "vitest";
+
+interface Member
+  extends
+    Devise.Models.Authenticatable,
+    Devise.Models.Rememberable,
+    Devise.Models.Validatable,
+    Devise.Models.MagicLinkAuthenticatable {}
+
+class Member extends Base {
+  declare static decodePasswordlessToken: Devise.Models.MagicLinkAuthenticatable.ClassMethods["decodePasswordlessToken"];
+  declare static findForMagicLinkAuthentication: Devise.Models.MagicLinkAuthenticatable.ClassMethods["findForMagicLinkAuthentication"];
+
+  static {
+    this.devise("magicLinkAuthenticatable", "rememberable");
+  }
+
+  async afterMagicLinkAuthentication(): Promise<void> {}
+}
+
+interface CombinedUser
+  extends Devise.Models.DatabaseAuthenticatable, Devise.Models.MagicLinkAuthenticatable {
+  password: string | null;
+}
+class CombinedUser extends Base {}
+
+class ApplicationController extends ActionController.Base {
+  override afterMagicLinkSentPathFor(_resourceOrScope: unknown): string {
+    return "/sent";
+  }
+}
+
+describe("Devise::Models::MagicLinkAuthenticatable", () => {
+  it("types the members it adds to a model", () => {
+    const member = new Member();
+    expectTypeOf(member.sendMagicLink({ rememberMe: true })).toEqualTypeOf<Promise<void>>();
+    expectTypeOf(member.encodePasswordlessToken()).toEqualTypeOf<string>();
+    expectTypeOf(member.isActiveForMagicLinkAuthentication()).toEqualTypeOf<boolean>();
+    expectTypeOf(new CombinedUser().password).toEqualTypeOf<string | null>();
+    // @ts-expect-error a model without databaseAuthenticatable has no password=
+    member.password = "password";
+  });
+
+  it("answers the class methods with the model they are called on", () => {
+    expectTypeOf(Member.decodePasswordlessToken("token", Member)).resolves.toEqualTypeOf<
+      [Member | null, Record<string, unknown>]
+    >();
+    expectTypeOf(Member.findForMagicLinkAuthentication({ email: "a@b.c" })).toEqualTypeOf<
+      Promise<Member | null>
+    >();
+  });
+
+  it("types every instance method of each module", () => {
+    type Methods<M extends object, Interface> =
+      Pick<Included<M>, Exclude<keyof Included<M>, keyof Base> & keyof Included<M>> extends Pick<
+        Interface,
+        Extract<Exclude<keyof Included<M>, keyof Base>, keyof Interface>
+      >
+        ? Exclude<keyof Included<M>, keyof Interface | keyof Base | `_${string}`>
+        : "a signature differs";
+
+    expectTypeOf<
+      Methods<MagicLinkAuthenticatable, Devise.Models.MagicLinkAuthenticatable>
+    >().toBeNever();
+  });
+});
+
+describe("Devise::Controllers::Helpers", () => {
+  it("types the helpers of controllers and views", () => {
+    expectTypeOf<
+      ApplicationController["afterMagicLinkSentPathFor"]
+    >().returns.toEqualTypeOf<string>();
+    expectTypeOf<ActionController.Base["magicLinkPath"]>().returns.toEqualTypeOf<string>();
+    expectTypeOf<ViewBase["magicLinkUrl"]>().returns.toEqualTypeOf<string>();
+  });
+});
diff --git a/packages/devise-passwordless/lib/models/magic-link-authenticatable.ts b/packages/devise-passwordless/lib/models/magic-link-authenticatable.ts
index 2cf10b551b..32eaccc071 100644
--- a/packages/devise-passwordless/lib/models/magic-link-authenticatable.ts
+++ b/packages/devise-passwordless/lib/models/magic-link-authenticatable.ts
@@ -8,6 +8,7 @@ import {
   stripHeredoc,
   type Duration,
 } from "@blazetrails/activesupport";
+import type { ModelClass } from "@blazetrails/devise/models.js";
 import { classModule, constSet } from "@blazetrails/ruby-compat/include";
 import { rbModDefineMethod } from "@blazetrails/ruby-compat/method-cache";
 import { defineAccessorHalf, rbClassInstanceMethods } from "@blazetrails/ruby-compat/object";
@@ -159,3 +160,38 @@ Devise.passwordlessSecretKey = null;

 mattrAccessor.call(Devise, "passwordlessExpireOldTokensOnSignIn");
 Devise.passwordlessExpireOldTokensOnSignIn = false;
+
+declare module "@blazetrails/devise/devise.js" {
+  namespace Devise {
+    namespace Models {
+      interface MagicLinkAuthenticatable {
+        isPasswordRequired(): boolean | Promise<boolean>;
+        get password(): string | null;
+        encodePasswordlessToken(...args: unknown[]): string;
+        sendMagicLink(options?: Options & { rememberMe?: unknown }): Promise<void>;
+        afterMagicLinkAuthentication(): void | Promise<void>;
+        isActiveForMagicLinkAuthentication(): boolean;
+        magicLinkInactiveMessage(): string;
+      }
+
+      namespace MagicLinkAuthenticatable {
+        interface ClassMethods extends Pick<
+          MagicLinkAuthenticatableClass,
+          | "passwordlessTokenizer"
+          | "passwordlessLoginWithin"
+          | "passwordlessExpireOldTokensOnSignIn"
+          | "passwordlessTokenizerClass"
+        > {
+          decodePasswordlessToken<T>(
+            this: ModelClass<T>,
+            ...args: unknown[]
+          ): Promise<[T | null, Options]>;
+          findForMagicLinkAuthentication<T>(
+            this: ModelClass<T>,
+            conditions: Options,
+          ): Promise<T | null>;
+        }
+      }
+    }
+  }
+}
diff --git a/packages/devise-passwordless/lib/monkeypatch.ts b/packages/devise-passwordless/lib/monkeypatch.ts
index a61d7157ec..50879aade7 100644
--- a/packages/devise-passwordless/lib/monkeypatch.ts
+++ b/packages/devise-passwordless/lib/monkeypatch.ts
@@ -10,6 +10,8 @@ declare module "@blazetrails/actionpack" {
   namespace ActionController {
     interface Base {
       afterMagicLinkSentPathFor(resourceOrScope: unknown): string;
+      magicLinkPath(resourceOrScope: unknown, ...args: unknown[]): string;
+      magicLinkUrl(resourceOrScope: unknown, ...args: unknown[]): string;
     }
   }
 }
diff --git a/packages/devise-passwordless/test/dummy/app/models/application-record.ts b/packages/devise-passwordless/test/dummy/app/models/application-record.ts
index c0b6e578d6..d84a512820 100644
--- a/packages/devise-passwordless/test/dummy/app/models/application-record.ts
+++ b/packages/devise-passwordless/test/dummy/app/models/application-record.ts
@@ -1,18 +1,16 @@
 import { Base } from "@blazetrails/activerecord";
+import type { Devise } from "@blazetrails/devise";
+import type {} from "@blazetrails/devise-passwordless";
 import { constSet } from "@blazetrails/ruby-compat/include";
 import { TopLevel } from "@blazetrails/ruby-compat/object";
-import type { MagicLinkAuthenticatable } from "@blazetrails/devise-passwordless/models/magic-link-authenticatable.js";

-export interface ApplicationRecord extends Pick<
-  MagicLinkAuthenticatable,
-  "encodePasswordlessToken" | "isActiveForMagicLinkAuthentication" | "magicLinkInactiveMessage"
-> {
+export interface ApplicationRecord
+  extends
+    Devise.Models.Authenticatable,
+    Devise.Models.Confirmable,
+    Devise.Models.MagicLinkAuthenticatable {
   email: string;
   password: string | null;
-  isActiveForAuthentication(): boolean;
-  inactiveMessage(): string;
-  skipConfirmationBang(): void;
-  skipConfirmationNotificationBang(): void;
 }

 export class ApplicationRecord extends Base {
```

## Acceptance criteria

- [ ] `Devise.Models.MagicLinkAuthenticatable`, with its `ClassMethods`, is a public interface in
      the shape trails#12045 settled on, config accessors included.
- [ ] A controller has `magicLinkPath` and `magicLinkUrl`.
- [ ] The dummy app's models use the public interfaces, with no private copy of a Devise member.
- [ ] A type test compares the interface with its module class, covers a model that also has
      `databaseAuthenticatable`, and fails without the change. `devise-passwordless` is off
      `parity/type-tests-pending.json`.
