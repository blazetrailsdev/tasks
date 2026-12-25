---
title: "MariaDB service health check login is refused while the server is up"
status: in-progress
updated: 2026-12-25
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#11847
claim: "2026-12-25T10:14:41Z"
assignee: "base-bundle-budget-measures-static-closure"
blocked-by: null
closed-reason: null
---

## Context

`Active Record MariaDB Tests (3)` on trails#11834 (run 51699828427, job 159818805476, 2026-12-25) failed in "Initialize containers" and ran no test. A re-run passed.

The log shows `mariadbd: ready for connections` at 01:14:07. Every probe from then until 01:14:34 logged `Access denied for user 'healthcheck'@'localhost' (using password: YES)`, and the container was marked unhealthy at 01:14:35. The server was up; only the `healthcheck` user's login was refused.

The probe is `healthcheck.sh --connect --innodb_initialized`, used by the three `mirror.gcr.io/library/mariadb:11` services in `.github/workflows/ci.yml` (lines 2225, 2349 and 2452). It logs in with a user and password the image creates at init. Why the login was refused is not known. The root user has no password here (`MARIADB_ALLOW_EMPTY_ROOT_PASSWORD`), so a probe need not depend on the `healthcheck` user.

## Acceptance criteria

- [ ] All three MariaDB services use a health check that does not depend on the `healthcheck` user's generated password, or the cause of the refused login is found and fixed.
- [ ] The check still fails until the final server accepts connections, not the image's temporary init server.
- [ ] The MariaDB lanes pass on the PR.
