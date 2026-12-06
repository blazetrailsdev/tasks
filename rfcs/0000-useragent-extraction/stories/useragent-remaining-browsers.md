---
title: "useragent: port the remaining browser classes"
status: ready
updated: 2026-12-06
rfc: "0000-useragent-extraction"
cluster: useragent
packages: [useragent]
deps: [useragent-land-on-main]
deps-rfc: []
est-loc: 1800
priority: null
pr: null
claim: null
assignee: null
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

Moved from RFC 0262 by this RFC.

## Acceptance criteria

- [ ] each remaining browser class ported to `packages/useragent/lib/browsers/`
- [ ] `Browsers.ALL` lists all fourteen classes in the gem's order
      (`browsers.rb:25-40`)
- [ ] each remaining spec ported and passing, test names unrenamed
