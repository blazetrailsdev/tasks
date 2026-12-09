---
title: "Devise::Hooks::Proxy delegates request to warden (hooks/proxy.rb:12) instead of a hand-written getter"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11289
claim: "2026-12-09T13:09:06Z"
assignee: "devise-hooks-proxy-delegates-request-to-warden"
blocked-by: null
closed-reason: null
---

## Context

`Devise::Hooks::Proxy` is `delegate :cookies, :request, to: :warden`
(`vendor/devise/v5.0.4/lib/devise/hooks/proxy.rb:12`). The port
(`packages/devise/lib/hooks/proxy.ts`, trails#11287) delegates only `cookies`:

```ts
delegate.call(this.prototype, "cookies", { to: "warden" });
…
get request() { return this.warden.request(); }
```

`request` is a hand-written getter because the two hosts of
`Devise::Controllers::Rememberable` disagree on its shape. The module reads
`request.env["devise.skip_storage"]`
(`vendor/devise/v5.0.4/lib/devise/controllers/rememberable.rb:23`), written in
the port as `this.request.env` (`packages/devise/lib/controllers/rememberable.ts`,
`Host.request` is a property). A controller's `request` is a property, while
`Warden::Mixins::Common#request` (`packages/warden/lib/mixins/common.ts:23`,
and devise's reopen in `packages/devise/lib/trails/warden-compat.ts`, from
`vendor/devise/v5.0.4/lib/devise/rails/warden_compat.rb:4-6`) is a method,
`request()`. So a delegated `request` would hand `Rememberable` a function.
`Proxy#session` (`hooks/proxy.rb:18-20`) is a getter for the same reason:
`SignInOut` reads `session` as the controller's property.

## Acceptance criteria

- `Hooks::Proxy` is `delegate.call(this.prototype, "cookies", "request", { to: "warden" })`,
  one call as in `hooks/proxy.rb:12`, with no hand-written `request` getter.
- The shape mismatch is settled at its source, not in `Proxy`: either
  `Warden::Mixins::Common#request` (and devise's `warden_compat` redefinition)
  becomes an accessor property, matching `ActionController::Metal#request`, with
  every `this.request()` caller in `packages/warden` and `packages/devise`
  updated; or, if the operator rules it stays a method, the getter gets its
  receipt and this story closes `PERMANENT:`.
- `pnpm parity:api --package devise` keeps `hooks/proxy.rb` at 100%, and
  `parity:api:calls` / `:calls:args` are green without a new baseline row.
- `packages/devise/test/models/hooks-and-strategies.trails.test.ts` and
  `packages/devise/test/strategies.trails.test.ts` stay green.
