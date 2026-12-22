---
title: "An image uploaded in a playground tab is analyzed, so chat shows its thumbnail"
status: in-progress
updated: 2026-12-22
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: 7
pr: trails#11696
claim: "2026-12-21T22:19:34Z"
assignee: "playground-firefox-reload-loses-opfs-db"
blocked-by: null
closed-reason: null
---

## Context

In a playground tab no image analyzer runs. `wasm-vips` needs
SharedArrayBuffer, which the playground does not serve (no cross-origin
isolation), so the tab stubs it (`packages/browser-runtime/vite.ts`,
`TAB_UNAVAILABLE`) and `ActiveStorage::Analyzer::ImageAnalyzer::Vips`
(`vendor/rails/v8.1.4.1/activestorage/lib/active_storage/analyzer/image_analyzer/vips.rb`)
cannot load. `image_magick.rb` shells out, which a tab cannot do.

So an uploaded image's blob has no `width` / `height`. Campfire's
`Message::Attachment#too_many_pixels_to_preview?`
(`vendor/campfire/v1.5.13/app/models/message/attachment.rb:52-53`) is then
true, `process_attachment_thumbnail` (`:39-40`) skips the thumb, and
`Messages::AttachmentPresentation#render_preview`
(`vendor/campfire/v1.5.13/app/helpers/messages/attachment_presentation.rb:22-26`)
renders a download link instead of an image. The chat smoke's "shows an
uploaded image after the app restarts" step
(`packages/website/playground/scripts/smoke.mjs`) cannot pass until this lands.

## Acceptance criteria

- An image uploaded in a playground tab is analyzed by Rails'
  `ImageAnalyzer::Vips`, so its blob carries `width` and `height`. For example,
  serve the playground cross-origin isolated (COOP/COEP) so `wasm-vips` loads,
  and drop the `wasm-vips` entry from `TAB_UNAVAILABLE`.
- In Chromium, an image uploaded to a chat room is still shown after the app
  restarts in the tab, through campfire's attachment helper
  (`app/helpers/messages/attachment-presentation.ts`). Moved here from
  `chat-boots-in-a-playground-tab` and `chat-playground-tab-runtime-loads-chat`
  by the operator on 2026-12-19.
- The playground smoke uploads `examples/chat/test/fixtures/files/moon.jpg`,
  sees its image, reloads, and sees it again (trails#11556 removed that step
  until this lands).
