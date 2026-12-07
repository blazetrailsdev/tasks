---
title: "useragent-remaining-browser-specs"
status: done
updated: 2026-12-07
rfc: "0279-useragent-extraction"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11217
claim: "2026-12-07T03:45:30Z"
assignee: "test-compare-credits-parameterised-shared-helpers"
blocked-by: null
closed-reason: null
---

## Context

`useragent-remaining-browsers` ported all eight remaining browser classes
(`packages/useragent/lib/browsers/{apple-core-media,itunes,libavformat,playstation,podcast-addict,vivaldi,wechat-browser,windows-media-player}.ts`)
and `Browsers.ALL` (`vendor/useragent/v0.16.11/lib/user_agent/browsers.rb:25-40`),
plus the bot, chrome_lighthouse, iron, libavformat, vivaldi and wechat_browser
specs. Six specs were left out to stay under the PR LOC ceiling; they were
translated and passed locally against the ported classes (~1,230 TS lines):

- `vendor/useragent/v0.16.11/spec/browsers/apple_core_media_user_agent_spec.rb`
- `.../itunes_user_agent_spec.rb`
- `.../other_user_agent_spec.rb` (its `it { expect(@useragent.version).to be_nil }`
  needs `toBeNil()`, since an empty `Version` answers `nil?`)
- `.../playstation_user_agent_spec.rb`
- `.../podcast_addict_user_agent_spec.rb`
- `.../windows_media_player_user_agent_spec.rb` (~500 lines alone)

Translate as the existing `packages/useragent/test/browsers/*-user-agent.test.ts`
do: shared examples become `sharedX(...)` functions, `it { expect(@useragent).to be_mobile }`
is `it("to be mobile", ...)`.

## Acceptance criteria

- [ ] each of the six specs ported to `packages/useragent/test/browsers/` and passing, test names unrenamed
- [ ] windows_media_player may ship in its own PR if the ceiling requires
