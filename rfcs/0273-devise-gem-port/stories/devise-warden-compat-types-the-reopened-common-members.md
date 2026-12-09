---
title: "Type warden_compat's reopened Common members by augmentation; drop the cookies declare on Strategies::Base"
status: in-progress
updated: 2026-12-09
rfc: "0273-devise-gem-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11289
claim: "2026-12-09T13:09:06Z"
assignee: "devise-hooks-proxy-delegates-request-to-warden"
blocked-by: null
closed-reason: null
---

## Context

`vendor/devise/v5.0.4/lib/devise/rails/warden_compat.rb:3-15` reopens
`Warden::Mixins::Common` and defines `request`, `reset_session!` and `cookies`,
so every includer (`Warden::Proxy`, `Warden::Strategies::Base`) answers them.
The port defines them at run time with `rbModDefineMethod(Common, …)`
(`packages/devise/lib/trails/warden-compat.ts`), but the types do not follow:
`Devise::Strategies::Base` carries

```ts
/** @noRailsEquivalent PERMANENT */
declare;
cookies: () => CookieJar;
```

(`packages/devise/lib/strategies/base.ts:13-14`), and `Hooks::Proxy` declares
`cookies` again (`packages/devise/lib/hooks/proxy.ts`). Neither member exists in
`vendor/devise/v5.0.4/lib/devise/strategies/base.rb`; the receipt is there only
because `@blazetrails/warden` exposes no seam a `declare module` augmentation
can reach (`CommonHost` is exported from `packages/warden/lib/index.ts` as a
type, but `StrategiesBase` and `Proxy` do not extend an augmentable interface
for the reopened members). It is convergeable debt carrying a `PERMANENT` token,
and it counts in devise's extra surface.

## Acceptance criteria

- `packages/devise/lib/trails/warden-compat.ts` types the three reopened members
  once, with a `declare module "@blazetrails/warden"` augmentation of the
  interface `Warden::Proxy` and `Warden::Strategies::Base` merge with (add that
  seam in `packages/warden` if it is missing), so `strategy.cookies()`,
  `warden.cookies()` and `resetSessionBang()` type-check with no local
  declaration.
- `declare cookies` and its `@noRailsEquivalent PERMANENT` receipt are deleted
  from `packages/devise/lib/strategies/base.ts`; `Hooks::Proxy`'s own `declare`
  stays only if `delegate` still needs it for typing.
- `pnpm parity:api:extra:gate` is green with devise's total unchanged or lower,
  and the published `.d.ts` of `@blazetrails/devise` type-checks without
  `skipLibCheck` (the examples-typecheck job).
