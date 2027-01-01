---
title: "The shared Redis is linked and both Sidekiq workers run in production"
status: draft
updated: 2027-01-01
rfc: "0000-trailmap-on-sidekiq"
cluster: beside-solid-queue
packages: ["sidekiq"]
deps: ["both-apps-mount-the-sidekiq-web-ui", "queue-checks-record-every-crossing"]
deps-rfc: []
est-loc: 150
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

**Repo:** trailmap (`docs/deploy.md`, `docs/deploy-rails.md`). The steps on the host are the operator's.

## Context

See the RFC, "Operations". The code is inert until Redis is linked and the process is scaled. Line numbers are trailmap `7980bacc` and sidekiq `212b277`.

On 2027-01-01 the host had the dokku redis plugin 1.42.1, `stop-timeout-seconds` at 30 for both apps, restart policy `on-failure:10`, and the twin's `worker` at 0. Sidekiq needs Redis 7.0 or later and warns unless the policy is `noeviction`.

## Acceptance criteria

- [ ] The runbook has the exact commands, in order: create `trailmap-redis` at `8.2.1`, set append-only persistence and `noeviction`, link both apps with `--no-restart`, deploy, scale `sidekiq=1`, install the cron.
- [ ] It has the rollback for one app and for both, what happens to jobs left in Redis, and how to change the Redis password.
- [ ] `CONFIG GET appendonly maxmemory-policy` on the service answers `yes` and `noeviction`, and both apps use database 0.
- [ ] The restart policy matches the operator's answer to open question 5.
- [ ] `/up/queues` answers 200 in both apps, both Web UIs list two processes, and one hour's checks show eight rows, all run in the right app.
- [ ] No preview app has `REDIS_URL`.
- [ ] The story records the date the 14 days start.
