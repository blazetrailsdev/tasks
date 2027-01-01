---
title: "Both apps mount the Sidekiq Web UI for signed-in viewers"
status: draft
updated: 2027-01-01
rfc: "0000-trailmap-on-sidekiq"
cluster: beside-solid-queue
packages: ["sidekiq", "actionpack", "devise"]
deps: ["probe-jobs-run-on-sidekiq-beside-solid-queue"]
deps-rfc: []
est-loc: 350
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap, both apps.

## Context

See the RFC, "The Web UI". Line numbers are trailmap `7980bacc` and sidekiq `212b277`.

- The UI can delete and retry jobs. Its README says to put your own authentication in front of it.
- Authelia covers only the public hostname. The loopback server block (`nginx.conf.sigil`, last block) and the `fleet` network reach the app without it.
- `viewerOf` names the signed-in person (`app/controllers/concerns/viewer.ts`, `rails/app/controllers/concerns/viewer.rb`). In the twin it is a private controller method, so a route constraint needs it moved.
- With OpenID Connect on, both concerns end a session that belongs to someone other than `Remote-User`, in a `before_action` (`_endAnotherPersonsSession`, `end_another_persons_session`). A route constraint runs no callbacks, so without a check of its own the UI would accept the last person's session.
- trails awaits an async constraint (`packages/actionpack/lib/action-dispatch/routing/mapper.ts:369-399` at alpha0.22).
- `/:owner` (`config/routes.ts:287`) would match `/sidekiq`.
- Writes need `Sec-Fetch-Site: same-origin` (`lib/sidekiq/web.ts:141`).

## Acceptance criteria

- [ ] `/sidekiq` shows the UI in both apps to a viewer. Anyone else gets 404, on the page and on its assets, including loopback and `fleet` requests without a viewer. Tests cover each case with OpenID Connect on and off.
- [ ] With OpenID Connect on, a session whose login differs from `Remote-User` gets 404, and so does a session with no `Remote-User`. The comparison ignores case, as the concerns do. Both apps test both cases.
- [ ] `sidekiq` is a reserved owner name in both apps.
- [ ] A test deletes a job through the UI with `Sec-Fetch-Site: same-origin`, and gets 403 without the header.
- [ ] The stylesheet and script are served from the built image in both apps.
- [ ] The UI is not mounted when `REDIS_URL` is unset, which includes every preview. The suites clear that variable, so these tests draw the routes with it set to a CI database.
- [ ] `rails/script/tandem --sidekiq` compares the UI's pages from two development servers on one Redis. Each difference is listed as intended with a reason, or filed against the sidekiq repository.
- [ ] `docs/deploy.md` says who can open it, that its writes are not on `/log`, and what its Stop button does to a worker.
