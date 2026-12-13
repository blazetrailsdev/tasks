---
title: "The Rails-facing autoloader API is held under the plugin by the zeitwerk-integration suite"
status: in-progress
updated: 2026-12-13
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: rails-api
packages: ["trailties"]
deps: ["vite-hot-update-drives-the-reloader"]
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11404
claim: "2026-12-13T20:35:59Z"
assignee: "trails-new-app-runs-on-trails-server-alone"
blocked-by: null
closed-reason: null
---

## Context

The RFC's claim is that `Trails.autoloaders`, `autoload_lib`
(`vendor/rails/v8.0.5.2/railties/lib/rails/application/configuration.rb:471-493`),
inflections, `collapse`, `ignore`, `autoload_once_paths` and
`do_not_eager_load` (`vendor/zeitwerk/v2.7.3/lib/zeitwerk/loader/config.rb:109-213`)
are unchanged and configure the graph the plugin builds. The glob's patterns
come from the loaders' roots, while `collapse`, `ignore` and inflections act
in the walk, so a pattern can include a file the walk ignores, or miss a root
pushed late.

`packages/trailties/test/application/zeitwerk-integration.test.ts` ports
`vendor/rails/v8.0.5.2/railties/test/application/zeitwerk_integration_test.rb`
and runs against a Node-loaded app.

## Acceptance criteria

- [ ] The suite's fixture application can be booted through the plugin, and
      the tests that do not depend on a plain-Node host run a second time
      that way, from a `*.trails.test.ts` file. No Rails test name is
      renamed or reworded.
- [ ] Covered under the plugin, each with the same assertions as the Node
      run: `autoload_lib` with an `ignore:`, a custom inflection, `collapse`,
      a `push_dir` with a namespace, `autoload_once_paths`,
      `do_not_eager_load`, and a reload that picks up a new file.
- [ ] An ignored file is never evaluated, although the glob may list it.
- [ ] A test parked on RFC 0142 story
      `non-eager-boot-defers-autoload-to-first-reference` stays parked in
      both runs.
- [ ] Any Rails-facing difference found is filed as a story with its Rails
      `file:line`, not accommodated in the test.

## Notes

`zeitwerk-push-dir-inside-configure-block` (RFC 0248, ready) edits the same
test file for an unrelated reason.

Under a ruling on RFC open question 1 other than (a) there is no server mode.
The suite then runs once more under vitest with the plugin's import graph, and
this story's dependency becomes `import-meta-glob-supplies-the-autoload-imports`
(RFC § "What each ruling changes").
