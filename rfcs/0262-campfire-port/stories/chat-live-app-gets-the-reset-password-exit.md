---
title: "Chat: deploy the reset-password exit fix to the live app"
status: blocked
updated: 2026-12-30
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 5
priority: null
pr: null
claim: null
assignee: null
blocked-by: "Needs the operator to approve and run (or authorize) a production deploy of the live chat app; the deploy script is the operator's, outside the repo. No code is left: trails#12035 merged 2026-12-29 (8a56e0417d) and is on main. Once a deploy containing it is approved or done, set this ready for the post-deploy checks."
closed-reason: null
---

## Context

The live chat app runs main at `eb9ff74564`, deployed for `chat-live-app-check-on-redis`. That check found that `examples/chat/script/admin/reset-password` changes the password and then never exits: ending the user's sessions opens a Redis connection, which keeps Node running. trails#12035 fixed it (`if (import.meta.main) exit();` at the end of the script), after that deploy. Until the next deploy the live script still works but has to be interrupted.

Upstream's script ends at its last line (`vendor/campfire/v1.5.13/script/admin/reset-password`).

The same check could not show that messages and uploads survive a deploy, because the app had none. The operator accepted that on 2026-12-29, so it is not owed; if the app has some by the next deploy, comparing their counts is cheap.

The deploy script is the operator's, outside this repo. A production deploy needs the operator's approval.

## Acceptance criteria

- [ ] The live app runs a build that contains trails#12035, and `/up` answers 200
- [ ] `script/admin/reset-password` exits by itself in the live `web` container. Running it with an email address no user has does not prove this, since that branch already exited; use a temporary user, and deactivate it afterwards
- [ ] The counts of users, messages and uploads match those taken before the deploy
- [ ] `REDIS_URL` is not printed in logs or in a PR, and `examples/chat/README.md` does not mention Dokku
