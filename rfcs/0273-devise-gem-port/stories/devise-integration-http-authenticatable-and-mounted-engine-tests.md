---
title: "devise-integration-http-authenticatable-and-mounted-engine-tests"
status: done
updated: 2026-12-13
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11405
claim: "2026-12-13T22:11:06Z"
assignee: "devise-integration-http-authenticatable-and-mounted-engine-tests"
blocked-by: null
closed-reason: null
---

## Context

Split from `devise-integration-timeoutable-http-database-and-engine-tests`, whose PR ported
`timeoutable_test.rb` and `database_authenticatable_test.rb` (bundled with `registerable_test.rb`)
and stopped at the 1000 LOC ceiling. Left here, under `vendor/devise/v5.0.4/test/integration/`:
`http_authenticatable_test.rb` (11 tests) and `mounted_engine_test.rb` (4).

Both ports are already written. They passed, typechecked, linted and had no assertion mismatch on
that PR's branch; they need only be committed. `devise.skipSessionStorage` takes `"httpAuth"`.

`packages/devise/test/integration/http-authenticatable.test.ts`:

```ts
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { Base64 } from "@blazetrails/ruby-compat/base64";
import type { Proxy as WardenProxy } from "@blazetrails/warden";
import "../test-helper.js";
import { Devise } from "../../lib/index.js";
import { useDeviseSchema } from "../orm/active-record.js";
import { teardown, swap } from "../support/helpers.js";
import { IntegrationTest } from "../support/http-method-compatibility.js";
import type { RouteHelpers } from "../support/integration.js";
import "../support/integration.js";
import { ApplicationController } from "../trails-app/app/controllers/application-controller.js";
import { User } from "../trails-app/app/active-record/user.js";

useDeviseSchema();

let t: IntegrationTest & RouteHelpers;

const isAuthenticated = (scope: string) => (t.warden() as WardenProxy).isAuthenticated(scope);

beforeEach(async ({ task }) => {
  t = new IntegrationTest(task.name) as IntegrationTest & RouteHelpers;
  await t.beforeSetup();
});

afterEach(async () => {
  vi.restoreAllMocks();
  await teardown(t);
});

describe("HttpAuthenticationTest", () => {
  async function signInAsNewUserWithHttp(
    username = "user@test.com",
    password = "12345678",
  ): Promise<User> {
    const user = await t.createUser();
    await t.get(t.usersPath({ format: "json" }), {
      headers: { HTTP_AUTHORIZATION: `Basic ${Base64.encode64(`${username}:${password}`)}` },
    });
    return user;
  }

  async function addOauth2Header(): Promise<void> {
    const user = await t.createUser();
    await t.get(t.usersPath({ format: "json" }), {
      headers: { HTTP_AUTHORIZATION: `OAuth ${Base64.encode64(`${user.email}:12345678`)}` },
    });
  }

  it("sign in with HTTP should not run model validations", async () => {
    await signInAsNewUserWithHttp();

    expect(User.validationsPerformed).toBeFalsy();
  });

  it("handles unverified requests gets rid of caches but continues signed in", async () => {
    await swap(ApplicationController, { allowForgeryProtection: true }, async () => {
      await t.createUser();
      await t.post(t.exhibitUserUrl(1), {
        headers: { HTTP_AUTHORIZATION: `Basic ${Base64.encode64("user@test.com:12345678")}` },
      });
      expect(await isAuthenticated("user")).toBeTruthy();
      expect(t.response.body).toEqual("User is authenticated");
    });
  });

  it("sign in should authenticate with http", async () => {
    await swap(Devise, { skipSessionStorage: [] }, async () => {
      await signInAsNewUserWithHttp();
      t.assertResponse(200);
      expect(t.response.body).toMatch('"email":"user@test.com"');
      expect(await isAuthenticated("user")).toBeTruthy();

      await t.get(t.usersPath({ format: "json" }));
      t.assertResponse(200);
    });
  });

  it("sign in should authenticate with http but not emit a cookie if skipping session storage", async () => {
    await swap(Devise, { skipSessionStorage: ["httpAuth"] }, async () => {
      await signInAsNewUserWithHttp();
      t.assertResponse(200);
      expect(t.response.body).toMatch('"email":"user@test.com"');
      expect(await isAuthenticated("user")).toBeTruthy();

      await t.get(t.usersPath({ format: "json" }));
      t.assertResponse(401);
    });
  });

  it("returns a custom response with www-authenticate header on failures", async () => {
    await signInAsNewUserWithHttp("unknown");
    expect(t.response.status).toEqual(401);
    expect(t.response.headers.get("WWW-Authenticate")).toEqual('Basic realm="Application"');
  });

  it("uses the request format as response content type", async () => {
    await signInAsNewUserWithHttp("unknown");
    expect(t.response.status).toEqual(401);
    expect(t.response.headers.get("Content-Type")).toEqual("application/json; charset=utf-8");
    expect(t.response.body).toMatch('"error":"Invalid email or password."');
  });

  it("returns a custom response with www-authenticate and chosen realm", async () => {
    await swap(Devise, { httpAuthenticationRealm: "MyApp" }, async () => {
      await signInAsNewUserWithHttp("unknown");
      expect(t.response.status).toEqual(401);
      expect(t.response.headers.get("WWW-Authenticate")).toEqual('Basic realm="MyApp"');
    });
  });

  it("sign in should authenticate with http even with specific authentication keys", async () => {
    await swap(Devise, { authenticationKeys: ["username"] }, async () => {
      await signInAsNewUserWithHttp("usertest");
      t.assertResponse(":success");
      expect(t.response.body).toMatch('"email":"user@test.com"');
      expect(await isAuthenticated("user")).toBeTruthy();
    });
  });

  it("it uses appropriate authentication_keys when configured with hash", async () => {
    await swap(Devise, { authenticationKeys: { username: false, email: false } }, async () => {
      await signInAsNewUserWithHttp("usertest");
      t.assertResponse(":success");
      expect(t.response.body).toMatch('"email":"user@test.com"');
      expect(await isAuthenticated("user")).toBeTruthy();
    });
  });

  it("it uses the appropriate key when configured explicitly", async () => {
    const authenticationKeys = { email: false, username: false };
    await swap(Devise, { authenticationKeys, httpAuthenticationKey: "username" }, async () => {
      await signInAsNewUserWithHttp("usertest");
      t.assertResponse(":success");
      expect(t.response.body).toMatch('"email":"user@test.com"');
      expect(await isAuthenticated("user")).toBeTruthy();
    });
  });

  it("test request with oauth2 header doesnt get mistaken for basic authentication", async () => {
    await swap(Devise, { httpAuthenticatable: true }, async () => {
      await addOauth2Header();
      expect(t.response.status).toEqual(401);
      expect(t.response.headers.get("WWW-Authenticate")).toEqual('Basic realm="Application"');
    });
  });
});
```

`packages/devise/test/integration/mounted-engine.test.ts`:

```ts
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ActionController } from "@blazetrails/actionpack";
import { constSet } from "@blazetrails/ruby-compat/include";
import { TopLevel } from "@blazetrails/ruby-compat/object";
import { Engine as TrailsEngine, Trails } from "@blazetrails/trailties";
import "../test-helper.js";
import { useDeviseSchema } from "../orm/active-record.js";
import { teardown } from "../support/helpers.js";
import { IntegrationTest } from "../support/http-method-compatibility.js";
import type { RouteHelpers } from "../support/integration.js";
import "../support/integration.js";

const MyMountableEngine = { name: "MyMountableEngine" };
const routes = Trails.application!.routes();
constSet(TopLevel, "MyMountableEngine", MyMountableEngine);

class Engine extends TrailsEngine {
  declare static routes: () => typeof routes;
  declare static call: typeof routes.call;

  static {
    constSet(MyMountableEngine, "Engine", this);
    TrailsEngine.register(this, import.meta.dirname);
    this.isolateNamespace(MyMountableEngine);
  }
}

constSet(
  MyMountableEngine,
  "TestsController",
  class extends ActionController.Base {
    async index(): Promise<void> {
      await this.render({ plain: "Root test successful" });
    }

    async innerRoute(): Promise<void> {
      await this.render({ plain: "Inner route test successful" });
    }
  },
);

Engine.routes().draw(function () {
  this.get("test", { to: "tests#innerRoute" });
  this.root({ to: "tests#index" });
});

routes.disableClearAndFinalize = true;

routes.draw(function () {
  this.authenticate("user", () => {
    this.mount(Engine, { at: "/mountable_engine" });
  });
});

useDeviseSchema();

let t: IntegrationTest & RouteHelpers;

const text = () => t.doc.documentElement.textContent.replace(/\s+/g, " ");

beforeEach(async ({ task }) => {
  t = new IntegrationTest(task.name) as IntegrationTest & RouteHelpers;
  await t.beforeSetup();
});

afterEach(async () => {
  vi.restoreAllMocks();
  await teardown(t);
});

describe("AuthenticatedMountedEngineTest", () => {
  it("redirects to the sign in page when not authenticated", async () => {
    await t.get("/mountable_engine");
    await t.followRedirectBang();

    t.assertResponse(":ok");
    expect(text()).toContain("You need to sign in or sign up before continuing.");
  });

  it("renders the mounted engine when authenticated", async () => {
    await t.signInAsUser();
    await t.get("/mountable_engine");

    t.assertResponse(":success");
    expect(text()).toContain("Root test successful");
  });

  it("renders a inner route of the mounted engine when authenticated", async () => {
    await t.signInAsUser();
    await t.get("/mountable_engine/test");

    t.assertResponse(":success");
    expect(text()).toContain("Inner route test successful");
  });

  it("respond properly to a non existing route of the mounted engine", async () => {
    await t.signInAsUser();

    await expect(t.get("/mountable_engine/non-existing-route")).rejects.toThrow(
      ActionController.RoutingError,
    );
  });
});
```

## Acceptance criteria

- Both files are ported with their Rails test names and pass, and
  `pnpm parity:test --package devise --assertions` shows no missing test and no assertion mismatch
  in either.
