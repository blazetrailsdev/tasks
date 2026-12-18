---
title: "Chat: deploy the app to the local Dokku host"
status: in-progress
updated: 2026-12-17
rfc: "0262-campfire-port"
cluster: campfire-app
packages: ["examples"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: trails#11521
claim: "2026-12-17T03:11:04Z"
assignee: "chat-deploy-to-local-dokku"
blocked-by: null
closed-reason: null
---

## Context

`examples/chat`, the Campfire port, has only run in development, in tests and under the load test. Operator request, 2026-12-16: deploy it to the local Dokku host.

`examples/chatter` is the precedent. It is a different app, already live as the Dokku app `chatter`. `examples/chatter/bin/deploy` stages the monorepo, builds the image on the host and runs `dokku git:from-image`; the one-time setup is in `examples/chatter/README.md`, "Deploying to Dokku". `examples/chat` has no Dockerfile, `bin/deploy`, Procfile or `app.json`.

What differs from `chatter`:

- **Two processes.** `config/environments/production.ts` uses Solid Queue, so `bin/jobs` must run beside the web server (`Procfile.dev`). trailmap runs the same pair on Dokku: its `Procfile` and `app.json` are the model.
- **SQLite, four databases.** `config/database.ts` puts the primary, cable, cache and queue databases in `storage/db/`, and `config/storage.ts` puts uploads in `storage/files`. Both processes need the same `storage` mount, on this one host.
- **Nested workspace packages.** `examples/chat/packages/{platform-agent,surfguard}` have their own `package.json`. chatter's staging loop copies `examples/*/package.json` only, so it would miss them.
- **Media tools.** Upstream's image installs libvips and ffmpeg (`vendor/campfire/v1.5.13/Dockerfile`); `node:slim` has neither.
- **Push keys.** `config/initializers/vapid.ts` reads `VAPID_PRIVATE_KEY` and `VAPID_PUBLIC_KEY`.

## Acceptance criteria

- [ ] `examples/chat` has a `Dockerfile` and `Procfile`; the staging script and `app.json` live on the operator's host, not in trails (operator, 2026-12-18: no local server setup in this repo), and the staging copies the nested workspace packages
- [ ] The image builds views and assets, and contains the media tools the app calls at run time
- [ ] `db:prepare` runs once per deploy, before the new containers start, and not from an entrypoint that `web` and `worker` both run; a failure leaves the old containers serving
- [ ] `web` has a `/up` startup check and `worker` an uptime check; both are scaled to 1 (configured on the operator's host)
- [ ] The Dokku app `chat` serves `https://chat.deanoftech.com` with Let's Encrypt, and `storage` is mounted into both processes
- [ ] `SECRET_KEY_BASE` and the VAPID pair are generated once and set with `config:set`; they are not committed, and not printed in logs or the PR
- [ ] Checked on the live app: first-run setup, sign-in, a message reaching a second browser session without a reload (the WebSocket works through nginx), an image upload with its thumbnail, search, and a job run by `worker`
- [ ] A second deploy keeps the users, messages and uploads
- [ ] `examples/chat/README.md` does not mention Dokku (operator, 2026-12-16: the host is the operator's own system and not part of trails)

## Notes

- The first visitor to a fresh install becomes the administrator. Finish first-run setup before the domain is public, or immediately after, and give the operator the account.
- The app `chat` and its domain are new. Do not touch the `chatter` app, its database or its storage.
- A framework bug found on the way is filed against its package, not worked around in the app.
