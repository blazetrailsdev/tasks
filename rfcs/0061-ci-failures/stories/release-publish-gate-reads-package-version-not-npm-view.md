---
title: "Release Publish gate asks npm for a real version, not npm view"
status: in-progress
updated: 2026-12-27
rfc: "0061-ci-failures"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: trails#11962
claim: "2026-12-27T20:19:04Z"
assignee: "generated-app-installs-rc-packages-over-the-release"
blocked-by: null
closed-reason: null
---

## Context

`.github/workflows/release.yml:171` ("Every package is bootstrapped") decides a
package exists with `npm view "$name" name`, which reads the packument. The rest
of the release tooling does not: `scripts/release/bootstrap-packages.sh:14-17`
(`status_of`) asks for `https://registry.npmjs.org/<pkg>/<version>`, and
`docs/releasing.md:170-173` says why: the packument answers 404 for minutes after
a first publish, and `npm view` answers a staged publish's `0.0.0-stage`
placeholder.

Seen on trails#11859 (2026-12-25, run 51831079769) with `@blazetrails/flipper`:

- While its staged publish was unapproved, `/@blazetrails/flipper/latest`
  answered 200 with version `0.0.0-stage`. `npm view` still answered 404 then, so
  the gate was not fooled in this run. By the docs it can be: it would pass, the
  other packages would publish, and the unbootstrapped one could fail.
- After approval, `/@blazetrails/flipper/0.1.0-alpha0.18` answered 200 while
  `npm view` still answered 404, so the gate kept waiting on a package that was
  already live. The wait is capped at 10 minutes, after which the job fails.

## Acceptance criteria

- [ ] The gate asks the per-version registry endpoint, not `npm view` / the packument.
- [ ] A package whose only version is `0.0.0-stage` counts as not bootstrapped, and the error says its staged publish awaits approval.
- [ ] A package whose first real version is live passes while its packument still answers 404.
- [ ] A registry answer other than 200 or 404 still fails the step at once with that answer.
- [ ] The check is a script under `scripts/release/` with a test covering the placeholder, the lagging packument, a missing package and a registry error.
