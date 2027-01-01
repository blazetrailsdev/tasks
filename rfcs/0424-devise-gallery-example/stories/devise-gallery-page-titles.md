---
title: "devise-gallery-page-titles"
status: in-progress
updated: 2027-01-01
rfc: "0424-devise-gallery-example"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12183
claim: "2027-01-01T17:29:30Z"
assignee: "devise-gallery-page-titles"
blocked-by: null
closed-reason: null
---

## Context

`examples/devise-gallery/app/views/layouts/application.html.tse:4` renders
`<title><%= contentFor("title") ?? "Devise gallery" %></title>`.

- The plugin pages set `title`, but the tab then shows only the page's name ("Passkeys"), not that it is the gallery.
- Every Devise page falls back to "Devise gallery", so browser tabs, history and screen readers cannot tell
  them apart: sign-in, sign-up, password, confirmation, unlock, account editing, invitations, passkeys and the
  password-expired and verification-code pages, for all six account types.
- Most of those views come from the gems (`packages/devise-i18n/app/views/devise/**` and others), so a
  `contentFor("title")` in the app's views alone does not reach them. The app's own views without one are
  `members/{registrations,sessions}/new`, `two-factor-users/sessions/new`,
  `passkey-users/{passkeys,sessions}/new`, `teammates/invitations/edit`, `admins/unlocks/new` and
  `admins/paranoid-verification-code/show`.
- A page that `isDeviseController()` renders is in the chosen language, so its title must be too.

The operator asked for this while reviewing trails#12166.

## Acceptance criteria

- [ ] Every page of the gallery has a `<title>` that says what the page is, followed by the gallery's name. The
      index has the gallery's name alone.
- [ ] That includes the pages whose views come from a gem. No gem view is copied into the app only to set a title.
- [ ] Titles on Devise pages say which account type they are for, where two types have the same page.
- [ ] Titles on translated pages are in the chosen language, in all five languages.
- [ ] A form that is shown again with errors keeps the page's title.
- [ ] A test visits the gallery's pages and fails on a missing, generic or duplicate title. The language tour in
      `test/integration/locales.test.ts` also covers the titles.
- [ ] In the playground, the browser tab shows the new titles.
