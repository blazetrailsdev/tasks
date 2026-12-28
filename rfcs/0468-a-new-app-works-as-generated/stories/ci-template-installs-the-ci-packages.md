---
title: "The generated CI workflow installs ciPackages as Rails' does"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: trails#11991
claim: "2026-12-28T19:16:32Z"
assignee: "ci-template-installs-the-ci-packages"
blocked-by: null
closed-reason: null
---

## Context

Rails' generated CI workflow installs the system packages an app needs before checkout:
`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/github/ci.yml.tt:118-122` and
`:191-195` write `sudo apt-get install ... <%= ci_packages.join(" ") %>` unless `ci_packages` is empty.

`AppBase#ciPackages` is ported (`packages/trailties/lib/generators/app-base.ts:817`), but
`packages/trailties/lib/generators/trails/app/templates/github/ci.yml.tt` never names it, so a generated
app's CI has no "Install packages" step. The dead-port gate counts it as an `unreadPrivate` of `trailties`.

`dockerfileBinfileFixups` (`app-base.ts:758`) and `dependOnBootsnap` (`:866`) are in the same state: Rails
reads them at `.../templates/Dockerfile.tt:87-95`, `Gemfile.tt:27` and `config/boot.rb.tt:4`, and no trails
template does.

## Acceptance criteria

- `ci.yml.tt` writes the "Install packages" step in both jobs where Rails does, from `this.ciPackages()`,
  and the generator test for `ci.yml` covers an app with a package and one without.
- `dockerfileBinfileFixups` and `dependOnBootsnap` are each read by the template Rails reads them in, or
  deleted if the generated app has nothing for them to act on.
- `packages/trailties/parity/dead-port-mark.json` falls by each one converged.
