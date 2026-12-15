---
title: "chat-call-args-naming-converge"
status: draft
updated: 2026-12-15
rfc: "0280-package-owned-parity-config"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`campfire-example-units-join-parity-gates` enrolled `chat`, `platform-agent` and `surfguard` in every gate except `callArgsNaming` for `chat`, which keeps eleven `naming` rows (`pnpm parity:api:calls:args`, `namingFindings` in `packages/parity/lib/api-compare/lint-call-args.ts`), each needing a cross-package type change or a new port:

- `controllers/accounts/logos-controller.ts show`, `controllers/users/avatars-controller.ts show` (`week`), `controllers/qr-code-controller.ts show` (`year`): Ruby `1.week` / `1.year` (`vendor/campfire/v1.5.13/app/controllers/accounts/logos_controller.rb:9`, `qr_code_controller.rb:8`) are the `alias :week :weeks` / `alias :year :years` of `activesupport/lib/active_support/core_ext/numeric/time.rb:48` and `core_ext/integer/time.rb:21`, unported in `packages/activesupport/lib/duration.ts` (which has only `weeks` / `years`).
- `controllers/rooms/directs-controller.ts create` (`selectedUsers`, `directs_controller.rb:8`): TS passes `await this.selectedUsers().toArray()`; `Direct.findOrCreateFor` should take the relation.
- `helpers/messages-helper.ts messagePresentation` `h` (`apply`, `messages_helper.rb:69`) and `models/opengraph/metadata.ts sanitizeFields` `sanitize` x2 (`stripTags`, `opengraph/metadata.rb:18-19`): a `.toString()` stands between the calls because `sanitize` / `stripTags` (`packages/actionview/lib/helpers/sanitize-helper.ts:47-70`) and the html-sanitizer `sanitize` take `string`, not a `SafeBuffer`.
- `models/message/pagination.ts load` (`publicSend`), `models/user.ts passwordChallengeMatches` (`passwordDigestWas`), `models/user/bot.ts updateBotBang` (`delete`, an invented `deleteAttribute` helper, `user/bot.rb:32`), `models/webhook.ts post` (`tap`, `webhook.rb:23-24`).

## Acceptance criteria

- `examples/chat/parity.config.ts` has no `exempt` entry, and the `callArgsNaming` pin in `packages/parity/test/config.test.ts` drops `chat`.
- `pnpm parity:api:calls:args` is green with each row converged to the vendored Ruby.
