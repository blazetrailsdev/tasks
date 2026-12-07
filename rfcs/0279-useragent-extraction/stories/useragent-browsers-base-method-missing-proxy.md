---
title: "useragent-browsers-base-method-missing-proxy"
status: in-progress
updated: 2026-12-07
rfc: "0279-useragent-extraction"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11212
claim: "2026-12-07T01:03:43Z"
assignee: "ruby-compat-comparable-is-an-includable-module"
blocked-by: null
closed-reason: null
---

## Context

`UserAgent::Browsers::Base#method_missing` / `#respond_to?`
(`vendor/useragent/v0.16.11/lib/user_agent/browsers/base.rb:46-52`) answer any
product name in the agent list: `agents.gecko`, `agents.webkit`, `ua.Safari`.
The gem's own specs read through it, for example
`expect(@useragent.webkit.version).to eq("536.26")`
(`vendor/useragent/v0.16.11/spec/browsers/chrome_user_agent_spec.rb:87`) and
`@useragent.gecko.version` in `gecko_user_agent_spec.rb`.

trails#11195 landed `packages/useragent/lib/browsers/base.ts` with
`methodMissing` / `isRespondTo` as named methods and no trap, recorded as
"named method, no trap" in `docs/method-missing-definers.md`. So the port's
specs call `useragent.methodMissing("gecko")` explicitly
(`packages/useragent/test/browsers/gecko-user-agent.test.ts`), and
`Gecko#version` / `Chrome#version` call `this.methodMissing(...)` directly.

## Acceptance criteria

- [ ] `Browsers::Base` answers a missed product name through a Proxy spliced into
      its prototype chain (misses only). It forwards only the names `isRespondTo`
      claims, per root CLAUDE.md § "Ruby protocol methods with a different JS
      mechanism".
- [ ] The `docs/method-missing-definers.md` row for `user_agent/browsers/base.rb`
      reads `Proxy (proto chain)`.
- [ ] The spec ports read `useragent.gecko` / `useragent.webkit` as the gem
      does, with no explicit `methodMissing(...)` call.
- [ ] `Gecko#version` / `Chrome#version` read the product through the trap, as
      in `gecko.rb` / `chrome.rb`.
