---
title: "skip-gemspec-plugin-boots-without-a-package-name"
status: in-progress
updated: 2026-12-31
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#12110
claim: "2026-12-31T04:59:45Z"
assignee: "skip-gemspec-plugin-boots-without-a-package-name"
blocked-by: null
closed-reason: null
---

## Context

A plugin generated with `trails plugin new bukkits --mountable --skip-gemspec` installs, and then nothing in it boots:

    packages/zeitwerk/dist/registry.js:75
        loader.tag = name.slice(name.lastIndexOf("/") + 1);
    TypeError: Cannot read properties of undefined (reading 'slice')
        at lib/bukkits.ts:4

The generated `lib/bukkits.ts` calls `Registry.loaderForPackage` on the plugin's `package.json`
(`packages/trailties/lib/generators/trails/plugin/templates/lib/%dasherized_namespaced_name%.ts.tt:4`), and
`packages/zeitwerk/lib/registry.ts` reads its `name`. Under `--skip-gemspec` the manifest stands for the Gemfile and has
no `name` (`packages/trailties/lib/generators/trails/plugin/templates/package.json.tt`), which the ported tests
"skipping gemspec" and "skipping gemspec in full mode" assert
(`packages/trailties/test/generators/plugin-generator.test.ts`).

In Rails `Zeitwerk::Loader.for_gem` takes the tag from the root file's basename, and needs no gemspec.

Found while checking `plugin-development-packages-are-dev-dependencies`.

## Acceptance criteria

- [ ] `bin/trails test` passes in a fresh `--mountable --skip-gemspec` plugin.
- [ ] The two ported "skipping gemspec" tests still pass.
