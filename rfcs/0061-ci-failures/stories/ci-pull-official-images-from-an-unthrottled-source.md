---
title: "ci-pull-official-images-from-an-unthrottled-source"
status: in-progress
updated: 2026-12-18
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11567
claim: "2026-12-18T23:55:40Z"
assignee: "ci-pull-official-images-from-an-unthrottled-source"
blocked-by: null
closed-reason: null
---

## Context

CI pulls every Docker Official Image anonymously from Docker Hub, so a shared runner address that Docker Hub refuses reds the job. Seen in runs 49899075692 and 49904614640 (`toomanyrequests: too many failed login attempts for username or IP address`): 2 of the last 200 failed CI runs since 2026-12-10, as read on 2026-12-17. The database, Redis and Action Cable lanes were the ones checked.

`ci-pull-official-images-from-ecr-mirror` proposed `public.ecr.aws/docker/library/` on the premise that it has no such limit. trails#11535 tried it and dropped it. ECR refused pulls in 2 of 3 full CI runs:

- run 50141400136, job 154616219759: `mariadb:11`, `toomanyrequests: Data limit exceeded`, on all three tries
- run 50145288288, job 154628606667: `postgres:17`, `toomanyrequests: Rate exceeded`, on all three tries

The references, in `.github/workflows/ci.yml`: `postgres:17` (three service images and the worker-postgres `docker run`), `redis:7`, `memcached:1.6`, `mysql:8`, and `mariadb:11` (two service images).

Candidates, none tested:

- Our own copies on GHCR, refreshed by a scheduled workflow. Needs someone to create the packages and set their visibility.
- Authenticated Docker Hub pulls through a service's `credentials:`. Needs a Docker Hub account and secrets, which a fork's pull request cannot read.
- `mirror.gcr.io/library/<image>:<tag>`. Its limits for anonymous pulls have not been checked.

## Acceptance criteria

- [ ] The chosen source's pull limits are stated from its documentation, for a runner that shares its address.
- [ ] Every official image in `ci.yml` is pulled from it, with the tag unchanged.
- [ ] At least five full CI runs (`run-full-ci`) pass with no refused pull.
