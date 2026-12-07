---
title: "useragent: port the remaining browser classes"
status: in-progress
updated: 2026-12-07
rfc: "0279-useragent-extraction"
cluster: useragent
packages: [useragent]
deps: [useragent-land-on-main]
deps-rfc: []
est-loc: 1800
priority: null
pr: trails#11214
claim: "2026-12-07T02:24:20Z"
assignee: "useragent-remaining-browsers"
blocked-by: null
closed-reason: null
---

## Context

`useragent-land-on-main` brings `UserAgent.parse`, `Version`, `Comparable`,
`OperatingSystems` and six browser classes to `packages/useragent`:
`Chrome`, `Edge`, `Gecko`, `InternetExplorer`, `Opera`, `Webkit`
(`packages/useragent/lib/browsers/*.ts`). `Browsers::ALL`
(`vendor/useragent/v0.16.11/lib/user_agent/browsers.rb:25-40`) has fourteen
entries, so an agent the gem classifies with a missing class falls through to
the next ported one (a Vivaldi agent parses as `Chrome`).

Remaining, under `vendor/useragent/v0.16.11/lib/user_agent/browsers/`:
`apple_core_media.rb`, `itunes.rb`, `libavformat.rb`, `playstation.rb`,
`podcast_addict.rb`, `vivaldi.rb`, `wechat_browser.rb`,
`windows_media_player.rb`; and the specs under
`vendor/useragent/v0.16.11/spec/browsers/` not yet ported:
`apple_core_media`, `bot`, `chrome_lighthouse`, `iron`, `itunes`,
`libavformat`, `other`, `playstation`, `podcast_addict`, `vivaldi`,
`wechat_browser`, `windows_media_player` (`*_user_agent_spec.rb`).

`Browsers::ALL` is `browsers.rb:25-40` (`ALL = [` at `:25`, `].freeze` at
`:40`), checked against `vendor/useragent/v0.16.11`. The `:22-37` cited by this
story's RFC 0262 version was wrong.

Sizing: the 12 specs are 1,373 Ruby lines and the eight classes 623. The six
ported specs came to 1.16× their Ruby size (2,934 → 3,402 lines), so the specs
are about 1,600 TS lines and the classes about 200. The 900 in the RFC 0262
version counted the classes and not the specs. The specs translate
mechanically, as the six ported ones did.

Moved from RFC 0262 by this RFC.

## Acceptance criteria

- [ ] each remaining browser class ported to `packages/useragent/lib/browsers/`
- [ ] `Browsers.ALL` lists all fourteen classes in the gem's order
      (`browsers.rb:25-40`)
- [ ] the bot, chrome_lighthouse, iron, libavformat, vivaldi and wechat_browser
      specs ported and passing, test names unrenamed; the other six specs
      (apple_core_media, itunes, other, playstation, podcast_addict,
      windows_media_player) moved to `useragent-remaining-browser-specs` to
      keep the PR under the LOC ceiling
