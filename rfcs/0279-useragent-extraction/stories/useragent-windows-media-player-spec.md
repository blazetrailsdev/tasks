---
title: "useragent-windows-media-player-spec"
status: in-progress
updated: 2026-12-07
rfc: "0279-useragent-extraction"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11226
claim: "2026-12-07T13:34:35Z"
assignee: "test-compare-ruby-collects-shared-examples-for"
blocked-by: null
closed-reason: null
---

## Context

`useragent-remaining-browser-specs` ported five of the six remaining specs;
`vendor/useragent/v0.16.11/spec/browsers/windows_media_player_user_agent_spec.rb`
(493 lines, 268 examples) was left out to stay under the PR LOC ceiling. It is
the only useragent spec still unmatched: `pnpm parity:test` reports
789/1057 for useragent, all 268 missing rows in this file.

Translate as `packages/useragent/test/browsers/{apple-core-media,itunes}-user-agent.test.ts`
do: each `shared_examples` is a `sharedX(...)` function called inside each
`describe`; `it { expect(@useragent).not_to be_mobile }` is
`it("not to be mobile", ...)`. The spec's four `%w{...}.each do |v|` loops
(`:87`, `:103`, `:116`, `:129`) wrap a `describe "UserAgent: NSPlayer/#{v}"`;
port each as a `for (const v of [...])` around the `describe`, which
test-compare expands per element. `has_wmfsdk?` is `hasWmfsdk`, `classic?` is
`isClassic`, `wmfsdk_version` is `wmfsdkVersion`
(`packages/useragent/lib/browsers/windows-media-player.ts`).

This closes the last criterion of `useragent-full-parity-enrollment`
(`pnpm parity:test` 100% for useragent).

## Acceptance criteria

- [ ] `packages/useragent/test/browsers/windows-media-player-user-agent.test.ts` ports the spec, test names unrenamed, passing
- [ ] `pnpm parity:test` reports 1057/1057 for useragent
