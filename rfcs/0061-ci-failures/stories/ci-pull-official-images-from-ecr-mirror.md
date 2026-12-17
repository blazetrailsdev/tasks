---
title: "ci-pull-official-images-from-ecr-mirror"
status: closed
updated: 2026-12-17
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11535
claim: "2026-12-17T17:58:36Z"
assignee: "activestorage-image-magick-svg-analyzer-test-times-out-at-5s"
blocked-by: null
closed-reason: "FALSIFIED: the ECR mirror is rate limited too. On trails#11535 it refused pulls in 2 of 3 full CI runs (50141400136: Data limit exceeded; 50145288288: Rate exceeded), against 2 of the last 200 failed runs on Docker Hub. Replaced by ci-pull-official-images-from-an-unthrottled-source."
---

## Context

main went red at df07e02d (story red-df07e02d): `Active Record PostgreSQL Tests (3)`
(run 49899075692, job 153781042311) failed before checkout because the GitHub-hosted
runner's anonymous pull of `postgres:17` from Docker Hub was refused:
`toomanyrequests: too many failed login attempts for username or IP address`.
CI pulls every Docker Official Image anonymously from Docker Hub, so any shared runner
IP that Docker Hub throttles reds the job. No code change can prevent this.

Docker Official Images are mirrored at `public.ecr.aws/docker/library/<image>:<tag>`,
which needs no credentials and is not subject to Docker Hub's limits.

Anonymous Docker Hub pulls in `.github/workflows/ci.yml` (line numbers at df07e02d):

- `ci.yml:1112` — `docker run ... postgres:17` (worker-postgres)
- `ci.yml:1624`, `:1885`, `:1924` — service `image: postgres:17`
- `ci.yml:1831` — service `image: redis:7`
- `ci.yml:1843` — service `image: memcached:1.6`
- `ci.yml:1969` — service `image: mysql:8`
- `ci.yml:2053` — service `image: mariadb:11`
- `ci.yml:1763` `chrislusf/seaweedfs` and `:1766` `fsouza/fake-gcs-server` are not
  official library images and are not on the ECR `docker/library` mirror. They stay on
  Docker Hub unless a verified ECR or ghcr copy exists with the same digest.

## Acceptance criteria

- Every official-image reference above is spelled `public.ecr.aws/docker/library/<image>:<tag>`,
  with the tag unchanged.
- Any comment or devcontainer note tying a pinned version to Docker Hub stays accurate.
- The PR carries `run-full-ci` (it changes `ci.yml`), and every adapter lane
  (SQLite, PostgreSQL, MariaDB/MySQL) plus the redis and memcached jobs pass with the mirrored images.
- `grep -nE 'image: (postgres|redis|memcached|mysql|mariadb):' .github/workflows/ci.yml` finds nothing.
