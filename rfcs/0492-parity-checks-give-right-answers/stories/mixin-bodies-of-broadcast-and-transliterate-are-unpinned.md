---
title: "mixin-bodies-of-broadcast-and-transliterate-are-unpinned"
status: draft
updated: 2027-01-02
rfc: "0492-parity-checks-give-right-answers"
cluster: null
packages: []
deps:
  - body-pins-cover-only-the-first-def-of-a-multiply-defined-name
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

trails#12203 deleted two body pins, because the host class only declares the mixin's method and the pinned pair no longer matches:

- actioncable `server/base.rb:broadcast`, digest `4de724947a00d52a`. The body is `Broadcasting#broadcast`, `vendor/rails/v8.1.4.1/actioncable/lib/action_cable/server/broadcasting.rb:33`.
- i18n `backend/base.rb:transliterate`, digest `2532b64bd2ad94b2`. The body is `Transliterator#transliterate` in i18n's `backend/transliterator.rb`.

The mixin's own file defines the name a second time (`Broadcaster#broadcast`, `broadcasting.rb:52`, in actioncable), and its one pin holds that other body (`29e15dfe01e6e07d`, `231eb6448316c84a`). A pin is keyed by (package, rubyFile, rubyName), `keyOf` in `packages/parity/lib/api-compare/body-pins.ts`, so the register cannot hold both until `body-pins-cover-only-the-first-def-of-a-multiply-defined-name` adds the owner to the key. Until then an upstream change to either mixin body goes unnoticed.

## Acceptance criteria

- [ ] `packages/actioncable/parity/body-pins.json` pins `Broadcasting#broadcast` beside `Broadcaster#broadcast`.
- [ ] `packages/i18n/parity/body-pins.json` pins `Transliterator#transliterate` beside the other `transliterate` of its file.
- [ ] Each pin is added after the port is read against the Ruby body. `pnpm parity:api:pins` passes.
