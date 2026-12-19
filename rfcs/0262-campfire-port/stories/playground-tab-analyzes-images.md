---
title: "An image uploaded in a playground tab is analyzed, so chat shows its thumbnail"
status: draft
updated: 2026-12-19
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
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
- Chat's message shows the uploaded image's thumbnail in the tab, and the
  smoke's upload step passes on Chromium.
