---
rfc: "0000-third-party-licensing"
title: "Third-party licensing: notices and dependency licenses kept current by CI"
status: active
created: 2026-12-06
updated: 2026-12-06
owner: "@deanmarano"
packages: []
clusters:
  - papers
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. Never use a `draft-` prefix —
     `draft` is a lifecycle status, not a dir prefix (see top-level README). -->

# RFC — Third-party licensing: notices and dependency licenses kept current by CI

## Summary

trails ports roughly 70 upstream Ruby sources and publishes about 72 npm
packages, but nothing checks that a published package carries its upstream
notices, or that a runtime dependency's license is one trails can ship. This
RFC adds a `papers` CI job, backed by a generator, that derives each package's
license metadata from its upstreams and its runtime dependency closure, and
fails whenever a dependency is added or a license changes without that change
being reflected in every package that inherits it.

## Motivation

Measured on 2026-12-06:

- `@blazetrails/actionpack` depends at runtime on `ua-parser-js@^2.0.9`, which
  is `AGPL-3.0-or-later` (`pnpm licenses list --json -r`). No check caught it
  entering, and every app installing actionpack pulls it in. Its convergence
  is story `allow-browser-parses-with-ua-parser-js-not-the-useragent-gem`.
- Only 6 packages carry a `NOTICE` (`date`, `did-you-mean`, `globalid`,
  `i18n`, `ruby-compat`, `thor`; trails#10626, trails#10638), and 13 a
  `LICENSE`. The rest publish ported code with no upstream copyright, which
  the upstream MIT, BSD, Ruby and Apache-2.0 licenses all require.
- The root `LICENSES.md` covers only the code/docs split. It names no
  upstream and no third-party dependency.

## Design

One generator, `pnpm papers` (`--write` to regenerate, check mode by
default), and one CI job, `papers`, that runs the check. Detail is in story
`papers-ci-job`. In short:

- **Inputs.** Each package's upstream sources (the `sources` mapping in
  `parity.config.ts`, versions from `vendor/sources.lock.json`, license text
  from each `vendor/<source>/<version>/` license file), and each published
  package's runtime dependency closure from the lockfile, workspace edges
  included.
- **Outputs, all generated.** The package's `NOTICE`, in the existing
  `packages/i18n/NOTICE` format, and the root `LICENSES.md` third-party
  table. The `license` field in `package.json` is checked against an SPDX
  expression the generator derives.
- **Up the chain.** A change to one package's upstreams or dependencies
  changes the closure of every package that depends on it, `trails` included,
  and the check reports each one that is now stale or now reaches a
  disallowed license.
- **Policy.** A license allowlist; copyleft (GPL, AGPL, LGPL, SSPL, and
  similar) in a published package's runtime closure fails the job. An
  exception is a reviewed row in an only-shrink file.

## Non-goals

- **Splitting differently licensed ports into another repo.** Licenses attach
  to files and published tarballs, not to repositories, and every current
  upstream is permissive.
- **Dev-only and example dependencies.** They are not shipped. Copyleft there
  (sharp-libvips via wrangler, node-forge via expo) is out of scope.
- **Legal review.** This RFC enforces mechanics. It is not legal advice.

## Alternatives considered

- **A hand-maintained NOTICE per package.** It is what exists today, and 66
  packages lack one.
- **An external license scanner as the whole job.** It sees npm dependencies
  but not ported Ruby upstreams, which are the larger obligation here.

## Rollout

1. `papers-ci-job`: generator, CI job, backfill of every published package.

## Verification

- `pnpm papers` exits 0 on `main`, and every published package's tarball
  (`npm pack --dry-run`) lists a `NOTICE`.
- Adding a runtime dependency or an upstream without regenerating reds the
  `papers` job, as does any AGPL package in a published closure.

## Open questions

None.

## Changelog

- 2026-12-06: initial RFC
