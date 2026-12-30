---
title: "twitter-clone-tailwind-app-ui"
status: closed
updated: 2026-12-30
rfc: "0385-twitter-clone-full"
cluster: null
packages:
  - "actionpack"
  - "actionview"
  - "devise"
deps:
  - twitter-clone-tailwind-through-vite
deps-rfc: []
est-loc: 650
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "RFC 0385 superseded by 0424-devise-gallery-example"
---

## Context

After trails#11502, twitter-clone's HTML is a bare layout, a home page listing
the signed-in user's tweets, a dev mailbox, and Devise's generated views.
Posting, following and liking exist only as JSON endpoints
(`app/controllers/users/tweets-controller.ts`, `users/follows-controller.ts`,
`tweets/likes-controller.ts`). With Tailwind served through Vite
(`twitter-clone-tailwind-through-vite`), the app gets a real UI styled with
Tailwind utility classes.

## Acceptance criteria

- A styled layout with a nav (home, profile, edit account, log out / log in,
  sign up) and flash messages.
- Home shows the signed-in user's timeline (their tweets and those they
  follow) with a compose form; signed out, a landing page with sign-up and
  log-in links.
- A profile page per user (`/users/:handle`, HTML alongside the existing
  JSON) with their tweets, follower and following counts, and a follow button.
- Each tweet has a like button showing its like count.
- Compose, follow and like work from HTML forms: their controllers answer
  HTML with a redirect and a flash, and JSON as today (`respondTo`), with the
  API tests unchanged.
- Devise's generated views (sign in, sign up, edit account, password,
  confirmation, unlock) and the mailbox page use the same Tailwind styling.
- Integration tests drive compose, follow and like through the HTML forms.
