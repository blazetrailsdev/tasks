---
title: "AllowBrowser parses with ua-parser-js, not the useragent gem Rails uses"
status: done
updated: 2026-12-06
rfc: "0279-useragent-extraction"
cluster: useragent
packages: [actionpack]
deps: [useragent-land-on-main]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11200
claim: "2026-12-06T20:51:09Z"
assignee: "allow-browser-parses-with-ua-parser-js-not-the-useragent-gem"
blocked-by: null
closed-reason: null
---

## Context

`ActionController::AllowBrowser`'s `BrowserBlocker`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/allow_browser.rb:63-140`)
requires `useragent` (`:64`), parses with `UserAgent.parse(request.user_agent)`
(`:89-91`), asks `parsed_user_agent.version.to_s.present?` (`:93-95`),
`parsed_user_agent.bot?` (`:105-107`, `Browsers::Base#bot?`,
`vendor/useragent/v0.16.11/lib/user_agent/browsers/base.rb:67`), compares
`parsed_user_agent.version < UserAgent::Version.new(min.to_s)` (`:109-115`)
and normalizes `parsed_user_agent.browser.downcase` (`:125-130`).
The gemspec dependency is `vendor/rails/v8.0.5.2/actionpack/actionpack.gemspec:44`.

trails (`packages/actionpack/lib/action-controller/metal/allow-browser.ts`)
imports `UAParser` from `ua-parser-js` (`:2`) and `isBot` from
`ua-parser-js/bot-detection` (`:3`); `parsedUserAgent()` is
`new UAParser(this.request.userAgent ?? "")` (`:105-107`); `isBot()` is
`isBot(this.parsedUserAgent().getUA())` receipted
`@missingRailsArgs bot? — PERMANENT` (`:129-133`), since trails#10102.
`packages/actionpack/package.json:74` declares `"ua-parser-js": "^2.0.9"`,
which is AGPL-3.0-or-later, so every app installing actionpack installs AGPL
code.

Moved from RFC 0141 by this RFC. Deps on `useragent-land-on-main` only: the six
core browser classes and `Base#bot?` cover `SETS[:modern]` and every key Rails
documents; the remaining browsers are not required.

## Acceptance criteria

- [ ] `parsedUserAgent()` is `UserAgent.parse(this.request.userAgent)` from
      `@blazetrails/useragent`, with no `?? ""` unless `UserAgent.parse`'s own
      nil handling requires it (check `user_agent.rb`'s `parse`).
- [ ] `isBot()` is `this.parsedUserAgent().isBot()`; the
      `@missingRailsArgs bot? — PERMANENT` receipt is deleted.
- [ ] version comparison uses `UserAgent.Version` as `:109-115` does, and the
      browser name comes from `browser.downcase` with the `"internet explorer"` →
      `"ie"` arm (`:125-130`).
- [ ] `ua-parser-js` removed from `packages/actionpack/package.json` and from
      `pnpm-lock.yaml`; `@blazetrails/useragent` added as a dependency.
- [ ] `pnpm licenses list --prod` across the published `@blazetrails/*`
      packages shows no AGPL licence; any other AGPL hit is filed as its own story.
- [ ] `allow-browser.test.ts` (controller and metal) and
      `allow-browser.trails.test.ts` pass unrenamed; `pnpm parity:api:calls` and
      `:calls:args` gain no rows for `allow_browser.rb`.
