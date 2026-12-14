---
title: "controller-testing-ports-the-gems-remaining-suites"
status: in-progress
updated: 2026-12-14
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11430
claim: "2026-12-14T14:31:24Z"
assignee: "controller-testing-ports-the-gems-remaining-suites"
blocked-by: null
closed-reason: null
---

## Context

The PR that added `@blazetrails/controller-testing` (bundle `devise-assert-template-ports-rails-controller-testing`)
ports all of rails-controller-testing v1.0.5's `lib`, and its
`test/integration/template_assertions_test.rb`. The other three suites were ported and passed against that `lib`
(36 tests), but would have put the PR over its 1000 LOC ceiling:

- `vendor/rails-controller-testing/v1.0.5/test/controllers/assigns_test.rb:3-27`
- `vendor/rails-controller-testing/v1.0.5/test/controllers/template_assertions_test.rb:3-200`
- `vendor/rails-controller-testing/v1.0.5/test/helpers/template_assertions_test.rb:3-58`

Until they land, the `locals`, `count`, Regexp and `ArgumentError` arms of `assertTemplate`
(`packages/controller-testing/lib/template-assertions.ts`) have no test.

The helpers suite also needs an actionview fix. `render partial: "test/_directory/partial_with_locales"` looks in
`test/-directory`, because `PartialRenderer#findTemplate` (`packages/actionview/lib/renderer/partial-renderer.ts:113-115`)
and `RenderParser`'s `partialToVirtualPath` (`packages/actionview/lib/render-parser.ts:36-42`) dasherize a leading
underscore too. Rails looks the path up as given
(`vendor/rails/v8.1.4.1/actionview/lib/action_view/renderer/partial_renderer.rb`, `find_template`). The fix is the diff at the end.

The finished ports follow. `test-helper.ts` must also import `assigns-controller.js` and
`view-assigns-controller.js`. `hello/hello.html.tse` is an empty view.

### Corrections to the ports below (trails#11424 review)

- The PR already carries five tests of the controllers suite. Extend that file; do not replace it.
- The four `symbol` tests pass the colon form (`":hello-world"`, `":est/he"`, `{ layout: ":standard" }`).
- `renderFileRelativePath` stays `render({ file: "/test/dummy/README.rdoc" })`, as in the gem. Ignore the
  hand-built `Template` below. Rails 8.1 renders a file through `RawFile`, which never instruments
  `!render_template` (`vendor/rails/v8.1.4.1/actionview/lib/action_view/template/raw_file.rb:20-22`), so
  "file with relative path success" is parked as the integration suite's two file tests are, and the file lines
  of "assert template reset between requests" are dropped with a receipt.
- `test/dummy/README.rdoc` was removed from the PR; `renderFileAbsolutePath` needs it back.

## Acceptance criteria

- A partial in an underscore-prefixed directory renders.
- The three files below are added, with the dummy app files they need, and pass.
- `pnpm parity:test --package controller-testing` shows no missing test.

## Finished ports

`packages/controller-testing/test/controllers/assigns.test.ts`

```ts
import type {} from "@blazetrails/vitest-matchers";
import { describe, expect, it } from "vitest";
import { TestCase } from "@blazetrails/actionpack/testing";
import type { HashWithIndifferentAccess } from "@blazetrails/activesupport";
import { testCase } from "../test-helper.js";
import { AssignsController } from "../dummy/app/controllers/assigns-controller.js";
import { ViewAssignsController } from "../dummy/app/controllers/view-assigns-controller.js";

type Assigns = HashWithIndifferentAccess<unknown>;

class AssignsControllerTest extends TestCase {
  static {
    this.tests(AssignsController);
  }
}

describe("AssignsControllerTest", () => {
  const tc = testCase(AssignsControllerTest);

  it("assigns", async () => {
    await tc().process("testAssigns");
    expect(tc().assigns("foo")).toEqual("foo");
    expect(tc().assigns("foo")).toEqual("foo");
    expect((tc().assigns() as Assigns).get("foo")).toEqual("foo");
    expect((tc().assigns() as Assigns).get("foo")).toEqual("foo");

    const expectedHash = { foo: "bar" };
    expect(tc().assigns("fooHash")).toEqual(expectedHash);
  });

  it("view assigns", async () => {
    tc().controller = new ViewAssignsController();
    await tc().process("testAssigns");
    expect(tc().assigns("foo")).toBeNil();
    expect((tc().assigns() as Assigns).get("foo")).toBeNil();
    expect(tc().assigns("bar")).toEqual("bar");
    expect((tc().assigns() as Assigns).get("bar")).toEqual("bar");
  });
});
```

`packages/controller-testing/test/controllers/template-assertions.test.ts`

```ts
import { describe, expect, it, onTestFinished, vi } from "vitest";
import { TestCase } from "@blazetrails/actionpack/testing";
import { Assertion } from "@blazetrails/activesupport/testing/assertions";
import { ArgumentError } from "@blazetrails/ruby-compat/argument-error";
import { stderr } from "@blazetrails/ruby-compat/process-adapter";
import { testCase } from "../test-helper.js";
import { TemplateAssertionsController } from "../dummy/app/controllers/template-assertions-controller.js";

class TemplateAssertionsControllerTest extends TestCase {
  static {
    this.tests(TemplateAssertionsController);
  }
}

describe("TemplateAssertionsControllerTest", () => {
  const tc = testCase(TemplateAssertionsControllerTest);

  it("with invalid hash keys raises argument error", async () => {
    expect(() => tc().assertTemplate({ foo: "bar" } as never)).toThrow(ArgumentError);
  });

  it("with partial", async () => {
    await tc().get("renderWithPartial");
    tc().assertTemplate({ partial: "_partial" });
  });

  it("file with relative path success", async () => {
    await tc().get("renderFileRelativePath");
    tc().assertTemplate({ file: "README.rdoc" });
  });

  it("with file failure", async () => {
    await tc().get("renderFileAbsolutePath");

    expect(() => tc().assertTemplate({ file: "test/hello-world" })).toThrow(Assertion);
  });

  it("with nil passes when no template rendered", async () => {
    await tc().get("renderNothing");
    tc().assertTemplate(null);
  });

  it("with nil fails when template rendered", async () => {
    await tc().get("renderWithTemplate");

    expect(() => tc().assertTemplate(null)).toThrow(Assertion);
  });

  it("with empty string fails when template rendered", async () => {
    await tc().get("renderWithTemplate");

    expect(() => tc().assertTemplate("")).toThrow(Assertion);
  });

  it("with empty string fails when no template rendered", async () => {
    await tc().get("renderNothing");

    expect(() => tc().assertTemplate("")).toThrow(Assertion);
  });

  it("passes with correct string", async () => {
    await tc().get("renderWithTemplate");
    tc().assertTemplate("hello-world");
    tc().assertTemplate("test/hello-world");
  });

  it("passes with correct symbol", async () => {
    await tc().get("renderWithTemplate");
    tc().assertTemplate("hello-world");
  });

  it("fails with incorrect string", async () => {
    await tc().get("renderWithTemplate");

    expect(() => tc().assertTemplate("hello-planet")).toThrow(Assertion);
  });

  it("fails with incorrect string that matches", async () => {
    await tc().get("renderWithTemplate");

    expect(() => tc().assertTemplate("est/he")).toThrow(Assertion);
  });

  it("fails with repeated name in path", async () => {
    await tc().get("renderWithTemplateRepeatingInPath");

    expect(() => tc().assertTemplate("test/hello")).toThrow(Assertion);
  });

  it("fails with incorrect symbol", async () => {
    await tc().get("renderWithTemplate");

    expect(() => tc().assertTemplate("hello-planet")).toThrow(Assertion);
  });

  it("fails with incorrect symbol that matches", async () => {
    await tc().get("renderWithTemplate");

    expect(() => tc().assertTemplate("est/he")).toThrow(Assertion);
  });

  it("fails with wrong layout", async () => {
    await tc().get("renderWithLayout");

    expect(() => tc().assertTemplate({ layout: "application" })).toThrow(Assertion);
  });

  it("fails expecting no layout", async () => {
    await tc().get("renderWithLayout");

    expect(() => tc().assertTemplate({ layout: null })).toThrow(Assertion);
  });

  it("fails expecting not known layout", async () => {
    await tc().get("renderWithLayout");

    expect(() => tc().assertTemplate({ layout: 1 as never })).toThrow(ArgumentError);
  });

  it("passes with correct layout", async () => {
    await tc().get("renderWithLayout");
    tc().assertTemplate({ layout: "layouts/standard" });
  });

  it("passes with layout and partial", async () => {
    await tc().get("renderWithLayoutAndPartial");
    tc().assertTemplate({ layout: "layouts/standard" });
    tc().assertTemplate({ partial: "test/_partial" });
  });

  it("passed with no layout", async () => {
    await tc().get("renderWithTemplate");
    tc().assertTemplate({ layout: null });
  });

  it("passed with no layout false", async () => {
    await tc().get("renderWithTemplate");
    tc().assertTemplate({ layout: false });
  });

  it("passes with correct layout without layouts prefix", async () => {
    await tc().get("renderWithLayout");
    tc().assertTemplate({ layout: "standard" });
  });

  it("passes with correct layout symbol", async () => {
    await tc().get("renderWithLayout");
    tc().assertTemplate({ layout: "standard" });
  });

  it("assert template reset between requests", async () => {
    await tc().get("renderWithTemplate");
    tc().assertTemplate("test/hello-world");

    await tc().get("renderNothing");
    tc().assertTemplate(null);

    await tc().get("renderWithPartial");
    tc().assertTemplate({ partial: "test/_partial" });

    await tc().get("renderNothing");
    tc().assertTemplate({ partial: null });

    await tc().get("renderWithLayout");
    tc().assertTemplate({ layout: "layouts/standard" });

    await tc().get("renderNothing");
    tc().assertTemplate({ layout: null });

    await tc().get("renderFileRelativePath");
    tc().assertTemplate({ file: "README.rdoc" });

    await tc().get("renderNothing");
    tc().assertTemplate({ file: null });
  });

  it("locals option to assert template is not supported", async () => {
    await tc().get("renderNothing");

    let warningBuffer = "";
    const write = vi.spyOn(stderr, "write").mockImplementation((string) => {
      warningBuffer += String(string);
      return true;
    });
    onTestFinished(() => write.mockRestore());

    tc().assertTemplate({ partial: "customer_greeting", locals: { greeting: "Bonjour" } });
    expect(warningBuffer).toContain(
      "the :locals option to #assert_template is only supported in a ActionView::TestCase\n",
    );
  });
});
```

`packages/controller-testing/test/helpers/template-assertions.test.ts`

```ts
import { describe, expect, it } from "vitest";
import { TestCase } from "@blazetrails/actionview/test-case";
import { Assertion } from "@blazetrails/activesupport/testing/assertions";
import { testCase } from "../test-helper.js";

class RenderTemplateTest extends TestCase {
  declare render: (options: object) => Promise<string>;
}

function raised(block: () => void): Assertion {
  try {
    block();
  } catch (e) {
    if (e instanceof Assertion) return e;
    throw e;
  }
  return expect.unreachable("Assertion expected but nothing was raised");
}

describe("RenderTemplateTest", () => {
  const tc = testCase(RenderTemplateTest);

  it("supports specifying templates with a Regexp", async () => {
    await tc().render({ template: "test/hello-world" });
    tc().assertTemplate(/^test\/hello-world$/);
  });

  it("supports specifying partials", async () => {
    tc().controller.setControllerPath("test");
    await tc().render({ template: "test/calling-partial-with-layout" });
    tc().assertTemplate({ partial: "_partial-for-use-in-layout" });
  });

  it("supports specifying locals (passing)", async () => {
    tc().controller.setControllerPath("test");
    await tc().render({ template: "test/calling-partial-with-layout" });
    tc().assertTemplate({ partial: "_partial-for-use-in-layout", locals: { name: "David" } });
  });

  it("supports specifying locals (failing)", async () => {
    tc().controller.setControllerPath("test");
    await tc().render({ template: "test/calling-partial-with-layout" });
    const e = raised(() =>
      tc().assertTemplate({
        partial: "_partial-for-use-in-layout",
        locals: { name: "Somebody Else" },
      }),
    );
    expect(e.message).toMatch(/Somebody Else[^]*David/m);
  });

  it("supports different locals on the same partial", async () => {
    tc().controller.setControllerPath("test");
    await tc().render({ template: "test/render-two-partials" });
    tc().assertTemplate({ partial: "_partial", locals: { first: "1" } });
    tc().assertTemplate({ partial: "_partial", locals: { second: "2" } });
  });

  it("raises descriptive error message when template was not rendered", async () => {
    tc().controller.setControllerPath("test");
    await tc().render({ template: "test/hello-world-with-partial" });
    const e = raised(() =>
      tc().assertTemplate({ partial: "i-was-never-rendered", locals: { didNot: "happen" } }),
    );
    expect(e.message).toContain("i-was-never-rendered to be rendered but it was not.");
    expect(e.message).toContain('Expected ["/test/partial"] to include "i-was-never-rendered"');
  });

  it("specifying locals works when the partial is inside a directory with underline prefix", async () => {
    tc().controller.setControllerPath("test");
    await tc().render({ template: "test/render-partial-inside-directory" });
    tc().assertTemplate({
      partial: "test/_directory/_partial-with-locales",
      locals: { name: "Jane" },
    });
  });

  it("specifying locals works when the partial is inside a directory without underline prefix", async () => {
    tc().controller.setControllerPath("test");
    await tc().render({ template: "test/render-partial-inside-directory" });
    tc().assertTemplate({
      partial: "test/_directory/partial-with-locales",
      locals: { name: "Jane" },
    });
  });
});
```

`packages/controller-testing/test/dummy/app/controllers/assigns-controller.ts`

```ts
import { ActionController } from "@blazetrails/actionpack";
import { constSet } from "@blazetrails/ruby-compat/include";
import { TopLevel } from "@blazetrails/ruby-compat/object";

export class AssignsController extends ActionController.Base {
  static {
    constSet(TopLevel, "AssignsController", this);
  }

  foo?: string;
  fooHash?: Record<string, string>;

  async testAssigns(): Promise<void> {
    this.foo = "foo";
    this.fooHash = { foo: "bar" };
    await this.head(":ok");
  }
}
```

`packages/controller-testing/test/dummy/app/controllers/view-assigns-controller.ts`

```ts
import { ActionController } from "@blazetrails/actionpack";
import { constSet } from "@blazetrails/ruby-compat/include";
import { TopLevel, rbModDefineMethod } from "@blazetrails/ruby-compat/object";

export class ViewAssignsController extends ActionController.Base {
  static {
    constSet(TopLevel, "ViewAssignsController", this);
    rbModDefineMethod(this, "viewAssigns", () => ({ bar: "bar" }));
  }

  foo?: string;

  async testAssigns(): Promise<void> {
    this.foo = "foo";
    await this.head(":ok");
  }
}
```

`packages/controller-testing/test/dummy/app/controllers/template-assertions-controller.ts` (full version)

```ts
import { ActionController } from "@blazetrails/actionpack";
import { Template } from "@blazetrails/actionview";
import { File } from "@blazetrails/ruby-compat/file";
import { constSet } from "@blazetrails/ruby-compat/include";
import { TopLevel } from "@blazetrails/ruby-compat/object";

export class TemplateAssertionsController extends ActionController.Base {
  static {
    constSet(TopLevel, "TemplateAssertionsController", this);
  }

  variableForLayout?: string;

  async renderNothing(): Promise<void> {
    await this.head(":ok");
  }

  async renderWithTemplate(): Promise<void> {
    await this.render({ template: "test/hello-world" });
  }

  async renderWithTemplateRepeatingInPath(): Promise<void> {
    await this.render({ template: "test/hello/hello" });
  }

  async renderWithPartial(): Promise<void> {
    await this.render({ partial: "test/partial" });
  }

  async renderFileAbsolutePath(): Promise<void> {
    await this.render({ file: File.expandPath("../../README.rdoc", import.meta.dirname) });
  }

  // Rails 8.1's `render file:` is a `RawFile`, which never instruments
  // `!render_template` (vendor/rails/v8.1.4.1/actionview/lib/action_view/renderer/template_renderer.rb:26-27).
  // The Rails this gem's suite was written for rendered a Template with no virtual path.
  async renderFileRelativePath(): Promise<void> {
    const identifier = File.expandPath("../../README.rdoc", import.meta.dirname);
    const handler = Template.handlerForExtension("raw")!;
    await this.render({
      template: new Template(File.read(identifier), identifier, handler, { locals: [] }) as never,
    });
  }

  async renderWithLayout(): Promise<void> {
    this.variableForLayout = "hello";
    await this.render("test/hello-world", { layout: "layouts/standard" });
  }

  async renderWithLayoutAndPartial(): Promise<void> {
    await this.render("test/hello-world-with-partial", { layout: "layouts/standard" });
  }
}
```

`packages/controller-testing/test/dummy/app/views/test/_directory/_partial-with-locales.html.tse`

```erb
Hello <%= name %>
```

`packages/controller-testing/test/dummy/app/views/test/_layout-for-partial.html.tse`

```erb
Before (<%= name %>)
<%= yield %>
After
```

`packages/controller-testing/test/dummy/app/views/test/_partial-for-use-in-layout.html.tse`

```erb
Inside from partial (<%= name %>)
```

`packages/controller-testing/test/dummy/app/views/test/calling-partial-with-layout.html.tse`

```erb
<%= render({ layout: "layout-for-partial", partial: "partial-for-use-in-layout", locals: { name: "David" } }) %>
```

`packages/controller-testing/test/dummy/app/views/test/hello-world-with-partial.html.tse`

```erb
<%= render('/test/partial') %>
```

`packages/controller-testing/test/dummy/app/views/test/render-partial-inside-directory.html.tse`

```erb
<%= render({ partial: 'test/_directory/partial-with-locales', locals: { name: 'Jane' } }) %>
```

`packages/controller-testing/test/dummy/app/views/test/render-two-partials.html.tse`

```erb
<%= render({ partial: 'partial', locals: { first: '1' } }) %>
<%= render({ partial: 'partial', locals: { second: '2' } }) %>
```

`packages/actionview` fix

```diff
diff --git a/packages/actionview/lib/render-parser.ts b/packages/actionview/lib/render-parser.ts
index 4a12793e22..0eb4f30c12 100644
--- a/packages/actionview/lib/render-parser.ts
+++ b/packages/actionview/lib/render-parser.ts
@@ -38,7 +38,8 @@ export class Base {
       const directoryEnd = partialPath.lastIndexOf("/");
       if (directoryEnd >= 0)
         partialPath =
-          dasherize(partialPath.slice(0, directoryEnd)) + partialPath.slice(directoryEnd);
+          dasherize(partialPath.slice(0, directoryEnd)).replace(/(^|\/)-/g, "$1_") +
+          partialPath.slice(directoryEnd);
       return partialPath.replace(/(\/|^)([^/]*)$/, "$1_$2");
     } else {
       return partialPath;
diff --git a/packages/actionview/lib/renderer/partial-renderer.ts b/packages/actionview/lib/renderer/partial-renderer.ts
index 8097077e05..d8ab78c552 100644
--- a/packages/actionview/lib/renderer/partial-renderer.ts
+++ b/packages/actionview/lib/renderer/partial-renderer.ts
@@ -112,7 +112,10 @@ export class PartialRenderer extends AbstractRenderer {
    */
   protected findTemplate(path: string, locals: readonly string[]): RenderableTemplate {
     const directoryEnd = path.lastIndexOf("/");
-    if (directoryEnd >= 0) path = dasherize(path.slice(0, directoryEnd)) + path.slice(directoryEnd);
+    if (directoryEnd >= 0)
+      path =
+        dasherize(path.slice(0, directoryEnd)).replace(/(^|\/)-/g, "$1_") +
+        path.slice(directoryEnd);
     const prefixes = path.includes("/") ? [] : this.lookupContext.prefixes;
     return this.lookupContext.find(
       path,
```
