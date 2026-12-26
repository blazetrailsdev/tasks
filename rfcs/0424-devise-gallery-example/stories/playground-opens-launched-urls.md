---
title: "Playground: open a letter_opener message in a new tab, with a notice when blocked"
status: done
updated: 2026-12-26
rfc: "0424-devise-gallery-example"
cluster: playground-runtime
packages: ["browser-runtime", "website"]
deps: ["letter-opener-delivery-method-and-trailtie", "playground-seats-gem-engines"]
deps-rfc: []
est-loc: 400
priority: null
pr: trails#11884
claim: "2026-12-26T12:14:38Z"
assignee: "playground-boots-devise"
blocked-by: null
closed-reason: null
---

## Context

Part of the smallest useful slice (RFC § Rollout). RFC § Design 5. The pieces to follow:
the nodemailer alias in `packages/browser-runtime/vite.ts` (`resolve.alias`) with
`lib/shims/smtp-connection.ts`; `handle` in `packages/browser-runtime/lib/main.ts:550`,
which answers the preview's requests; and the message switch in
`packages/website/playground/src/host/main.ts:1139`. Requests wait their turn in
`serially`, so answer a message's URL before that queue, as module requests are.

## Acceptance criteria

- [ ] In the playground, `Launchy.open(path)` for a file under `/tmp/letter-opener/` opens
      `/preview/<tab>/tmp/letter-opener/…` in a new tab.
- [ ] The stand-in for `open` resolves to an object with an `exitCode`, such as
      `{ exitCode: 0 }`. `packages/letter-opener/lib/launchy.ts` reads it (trails#11826).
- [ ] That URL serves the message, its text version and its attachments with the right
      content types. No other path in the virtual filesystem is served, and `..` cannot
      reach one.
- [ ] A link in the message opens in the same tab and shares the preview's session.
- [ ] When `window.open` returns `null`, a notice shows the subject and an Open button. It
      can be dismissed, is announced to screen readers, and shows at phone width.
- [ ] Several messages sent at once show one notice that lists them all.
- [ ] `noopener` is not passed. A test asserts that a tab which opens shows
      no notice.
- [ ] A share guest's request opens no tab for the host. The host sees the notice.
- [ ] Messages still open after Restart. Attachments are binary, and `/tmp` files are kept
      as text in `localStorage` today, so check that path and its size limit.
- [ ] A test covers each criterion with an app that sends one message and has no accounts.
      `devise-gallery-in-the-playground` measures real browsers after a sign-up.
