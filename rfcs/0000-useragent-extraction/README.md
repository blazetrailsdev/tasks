---
rfc: "0000-useragent-extraction"
title: "Extract useragent from Campfire, enroll it fully in parity, and replace ua-parser-js in actionpack"
status: active
created: 2026-12-06
updated: 2026-12-06
owner: "@deanmarano"
packages:
  - useragent
  - actionpack
  - parity
  - examples
  - scripts
max-est-loc: 5500 # useragent-land-on-main moves an already-written, already-tested package (1,151 lib + 4,056 test lines) onto main; splitting a package's first landing leaves main with a half-registered package
clusters:
  - useragent
---

<!-- Unnumbered until merge: scripts/finalize-rfc.mjs swaps 0000 for the
     assigned number at merge. -->

# RFC — Extract useragent from Campfire, enroll it fully in parity, and replace ua-parser-js in actionpack

## Summary

`@blazetrails/actionpack` depends at run time on `ua-parser-js@^2.0.9`, which is
AGPL-3.0-or-later, so every app that installs actionpack installs AGPL code.
Rails does not use that parser: actionpack's gemspec depends on the MIT
`useragent` gem, and `AllowBrowser` parses with `UserAgent.parse`. A port of
`useragent` already exists, but only on the Campfire branch, under
`examples/campfire/packages/useragent`. This RFC lands that port on main as
`packages/useragent`, finishes it, enrolls it in every parity gate at zero
debt, converges `AllowBrowser` onto it, and removes ua-parser-js. One change
fixes both the fidelity gap and the licence.

## Motivation

Verified on 2026-12-06:

- `packages/actionpack/package.json:74` declares `"ua-parser-js": "^2.0.9"`.
  Its only reader is `packages/actionpack/lib/action-controller/metal/allow-browser.ts`
  (`:2` `import { UAParser } from "ua-parser-js"`, `:3`
  `import { isBot } from "ua-parser-js/bot-detection"`, `:105-107`
  `parsedUserAgent()`, `:131-133` `isBot()`). ua-parser-js 2.x is licensed
  AGPL-3.0-or-later.
- Rails: `vendor/rails/v8.0.5.2/actionpack/actionpack.gemspec:44` depends on
  `useragent ~> 0.16` (MIT, Copyright (c) 2015 Garry Shutler), and
  `vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/allow_browser.rb:64`
  does `require "useragent"`; `BrowserBlocker#parsed_user_agent` is
  `UserAgent.parse(request.user_agent)` (`:89-91`) and `#bot?` is
  `parsed_user_agent.bot?` (`:105-107`), which is
  `UserAgent::Browsers::Base#bot?`
  (`vendor/useragent/v0.16.11/lib/user_agent/browsers/base.rb:67`).
- The port lives only on branch `campfire-port-mega-997995` (trails#10888):
  landed by 995e3fbca6, moved under `examples/campfire/packages/useragent`
  by 6754562918. That branch also vendors `vendor/useragent/v0.16.11` (in
  `vendor/sources.lock.json`), maps it in
  `packages/parity/lib/api-compare/config.ts:187` (`APP_GEM_ROOTS`), and
  aliases it at `packages/website/aliases.ts:65`. Main has none of it.
- Ported: `user-agent.ts`, `comparable`, `version`, `operating-systems`,
  `browsers.ts`, `browsers/{base,chrome,edge,gecko,internet-explorer,opera,webkit}`,
  each with its spec. Not ported: `browsers/{apple_core_media,itunes,libavformat,playstation,podcast_addict,vivaldi,wechat_browser,windows_media_player}`.
- useragent has no runtime gem dependencies; the port depends only on
  `@blazetrails/ruby-compat`. `platform_agent` depends on useragent, not the
  reverse.

## Design

### Prior art folded in

- `allow-browser-parses-with-ua-parser-js-not-the-useragent-gem` (was RFC 0141)
  moves here and becomes the `AllowBrowser` convergence story, with the licence
  acceptance added. Its dep on `useragent-port` becomes `useragent-land-on-main`.
- `useragent-remaining-browsers` (was RFC 0262, `draft`) moves here, rewritten
  against `packages/useragent`.
- `useragent-port` (RFC 0262, in progress on trails#10888) stays in 0262: it
  is the record of the port that was written. Its deliverable reaches main
  through `useragent-land-on-main`; see § "After merge".
- `allow-browser-bot-predicate-must-read-the-parsed-user-agent` (RFC 0141) is
  done (trails#10102) and is cited, not moved.

### One copy, in `packages/`

useragent is a gem Rails itself depends on, so it is a framework package, not
an app-local one. It lives at `packages/useragent` on main. The Campfire
branch drops `examples/campfire/packages/useragent` on its next rebase onto
main and consumes `@blazetrails/useragent` as a workspace package, so
`platform-agent` (which stays in Campfire) imports the `packages/` copy. The
`useragent` row leaves `APP_GEM_ROOTS`, and `packageDirPath("useragent")`
resolves through the default `packages/<dir>` arm.

### Licence

`packages/useragent/LICENSE` carries the trails MIT notice and, below it,
upstream's copyright and permission notice verbatim from
`vendor/useragent/v0.16.11/LICENSE`. The MIT licence requires the upstream
notice to travel with substantial portions of the software; a port is one.

### Ordering

`useragent-land-on-main` comes first. The other three depend only on it and
may run in parallel. `AllowBrowser` does not wait for the remaining browsers:
`BrowserBlocker::SETS[:modern]` and every version key Rails documents name
Safari, Chrome, Firefox, Opera and IE, which the six ported classes produce,
and `bot?` lives in `Browsers::Base`, already ported. Until
`useragent-remaining-browsers` lands, an agent the gem would classify as
Vivaldi, WeChat, iTunes, etc. parses as the next ported class (a Vivaldi agent
as Chrome), so `allow_browser versions: { vivaldi: … }` cannot match. That is a
narrower gap than shipping AGPL code, and it closes when the browser story
lands. `useragent-full-parity-enrollment` reaches 100% on `parity:api` and
`parity:test` only after the browsers land, so it deps on both.

## Non-goals

- **platform_agent:** depends on useragent, stays in Campfire (RFC 0262).
- **Other AGPL in the graph:** this RFC removes ua-parser-js; if
  `pnpm licenses list` shows another AGPL package in a published
  `@blazetrails` package, `allow-browser-parses-with-ua-parser-js-not-the-useragent-gem` files a story
  for it rather than growing.
- **A repo-wide licence check:** keeping notices and dependency licences
  current in CI is RFC 0278 (`0278-third-party-licensing`, story
  `papers-ci-job`), whose AGPL policy allows `ua-parser-js` only until this
  RFC's AllowBrowser story lands.
- **Extending useragent's bot list:** upstream refuses such patches
  (`base.rb:67-80`); trails mirrors that.

## Alternatives considered

- **Keep ua-parser-js 1.x (MIT):** unmaintained line, still not what Rails
  reads, and leaves the `@missingRailsArgs bot? — PERMANENT` receipt.
- **Keep useragent under `examples/campfire/packages` and have actionpack
  import it from there:** a published framework package would depend on an
  example app's tree.
- **A bespoke regex classifier:** rejected by trails#10102.

## Rollout

1. `useragent-land-on-main`
2. In parallel: `useragent-remaining-browsers`,
   `allow-browser-parses-with-ua-parser-js-not-the-useragent-gem`
3. `useragent-full-parity-enrollment`

## After merge

- `pnpm tasks set-deps useragent-remaining-browsers useragent-land-on-main` and
  `pnpm tasks set-deps allow-browser-parses-with-ua-parser-js-not-the-useragent-gem useragent-land-on-main`
  if ingest has not already picked up the frontmatter edits.
- `pnpm tasks status-set useragent-remaining-browsers ready` (it was `draft`
  in RFC 0262).
- When `useragent-land-on-main` is done, update `useragent-port` (RFC 0262):
  its `packages/useragent` acceptance item is satisfied by that story, and the
  Campfire branch rebases onto main dropping its duplicate.

## Verification

- `grep -rn ua-parser packages/*/package.json pnpm-lock.yaml` returns nothing.
- `pnpm licenses list --prod` over every published `@blazetrails/*` package
  lists no AGPL licence.
- `parity:api` and `parity:test` report 100% for `useragent`; every
  `enrollment` list in `parity.config.ts` and every per-package mark gate
  named in `docs/parity-gates.md` includes `useragent` at 0.
- `allow-browser.ts` has no `@missingRailsArgs bot?` receipt and
  `isBot()` is `this.parsedUserAgent().isBot()`.

## Open questions

None. The extraction target (`packages/`), the ordering, and the Campfire
hand-off are decided above.

## Changelog

- 2026-12-06: initial RFC; folds in `allow-browser-parses-with-ua-parser-js-not-the-useragent-gem` (from RFC 0141) and `useragent-remaining-browsers` (from RFC 0262)
