---
title: "playground-passkeys-checked-in-safari"
status: blocked
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2027-01-01T17:29:30Z"
assignee: "devise-gallery-page-titles"
blocked-by: "Waits on the operator: needs Safari on a Mac and an iPhone. The agents run on Linux, where Playwright's WebKit has no navigator.credentials. Not checked in the devise-gallery-page-titles bundle."
closed-reason: null
---

## Context

trails#12158 made devise-webauthn run in the playground. Its acceptance criterion that `navigator.credentials` works in the
preview frame and in a popped-out preview was checked in Chromium and Firefox, not in Safari: Playwright's Linux WebKit has
no `navigator.credentials`, even in a top-level page. The smoke test
(`packages/website/playground/scripts/smoke-devise-webauthn.mjs`) therefore checks only that the script runs there.

The gem's script fetches its options before it calls `navigator.credentials`
(`packages/devise-webauthn/app/assets/javascript/devise/webauthn.js`, the `submit` listeners). Check that Safari still counts the
visitor's click by then. The gallery has no passkey form until `devise-gallery-passkeys`; before that, the calls can be made
from the preview frame's console.

## Acceptance criteria

- [ ] In Safari on macOS, and on iOS, a passkey is created and used from the preview frame (macOS) and from a popped-out preview.
      The result and the Safari version are recorded.
- [ ] If Safari refuses the frame, the gallery's passkeys page tells the visitor to open the preview in a new tab.
