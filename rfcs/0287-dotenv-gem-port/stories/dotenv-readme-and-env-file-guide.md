---
title: "Write the @blazetrails/dotenv README: install, cascade, and when node --env-file is enough"
status: in-progress
updated: 2026-12-23
rfc: "0287-dotenv-gem-port"
cluster: dotenv-trails
packages: ["dotenv"]
deps: ["dotenv-load-entry-and-bundler-require-boot"]
deps-rfc: []
est-loc: 40
priority: null
pr: trails#11755
claim: "2026-12-23T13:46:10Z"
assignee: "dotenv-readme-and-env-file-guide"
blocked-by: null
closed-reason: null
---

## Context

RFC Non-goals. The package needs a README a trails developer can follow
without reading the gem's, and the RFC commits to saying plainly when the port
is not needed. The gem's README (`vendor/dotenv/v3.2.0/README.md`) is the
source for behaviour; the boot mechanics are trails' own
(`packages/ruby-compat/lib/bundler.ts:21-33`).

## Acceptance criteria

- [ ] `packages/dotenv/README.md` covers: `pnpm add @blazetrails/dotenv` and
      nothing else to load `.env` in a trails app; the file cascade and its
      precedence, with `.env.local` skipped in test; `Dotenv.Trails.overwrite`
      and `files`; `import "@blazetrails/dotenv/load"` for scripts and for
      loading before other dependencies; `Dotenv.requireKeys`; `autorestore`
      in tests.
- [ ] It states that an app needing none of the gem's semantics (`${VAR}` and
      `$(cmd)` substitution, overwrite mode, the per-environment cascade) can
      use `node --env-file=.env` with no package at all.
- [ ] It states that the package requires trailties and has no `dotenv`
      command-line tool, and names `node --env-file` and npm `dotenv-cli` as
      the tools for running a command under a `.env` file.
- [ ] It states that this is a port of the Ruby gem and not a wrapper over npm
      `dotenv`, and that the two parse some files differently.
- [ ] It warns that `$(cmd)` runs a shell command at boot, as the gem does, so
      a `.env` file is code and is not to be loaded from an untrusted source.
- [ ] Every code sample in it is exercised by an existing test, or is copied
      from one.

## Verification

```sh
pnpm prettier --check packages/dotenv/README.md
```
