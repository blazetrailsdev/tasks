---
title: "Engine calledFrom is undefined where import.meta.dirname is (browser, bundles)"
status: blocked
updated: 2026-12-28
rfc: "0471-views-and-packaged-engines"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11999
claim: "2026-12-28T22:26:26Z"
assignee: "engine-called-from-undefined-without-import-meta-dirname"
blocked-by: "Operator decision: engines now register with import.meta.url (trails#11999), but the browser smoke cannot pass without the importMetaPaths plugin, because in a bundle import.meta.url is the chunk's URL and no longer names the package. Options: (a) keep a build-time plugin and drop that criterion; (b) name another build-time source for the path."
closed-reason: null
---

## Context

`Rails::Engine.inherited` derives `called_from` itself, from `caller_locations` (`vendor/rails/v8.0.5.2/railties/lib/rails/engine.rb:360-371`), and `Engine#config` hands it to `find_root` (`engine.rb:553`). trails passes it at each registration site as `import.meta.dirname`: `packages/trailties/lib/trailties/action-view.ts:53` is `Engine.register(this, import.meta.dirname)`, and so are the engines in actioncable, activestorage, actionmailbox, actiontext, turbo, stimulus, solid-queue, solid-cache and solid-cable.

`import.meta.dirname` is Node-only. In a browser (and any bundle that does not define it) it is `undefined`, so `Engine.findRoot(undefined)` falls to `findRootWithFlag("lib", undefined)` and raises `Could not find root path for Trailtie` (`packages/trailties/lib/engine.ts:188`). That took blazetrails.dev/playground down for a day after trails#10715 made ActionView's railtie an Engine. trails#10753 worked around it inside the example: a Vite plugin (`examples/browser-sqlite/vite.config.ts`, `importMetaPaths`) rewrites `import.meta.dirname` / `filename` to a path under `/node_modules/@blazetrails`, and `src/runtime/main.ts` seats that directory in the virtual filesystem. The sibling story `worker-bundle-import-meta-url-undefined-in-workerd` did the same job for workerd.

## Acceptance criteria

- A framework engine's `calledFrom` is derived where Rails derives it, in the port of `Engine.inherited`'s registration (`engine.rb:360-371`), from a source that exists off Node (`import.meta.url` through the path adapter's `fileURLToPath`, or the caller location), not from `import.meta.dirname` at each call site.
- Booting `examples/browser-sqlite` passes `pnpm smoke`, with the `importMetaPaths` plugin kept.
- No `Engine.register(this, import.meta.dirname)` remains in a package's `lib/`.

## Ruling (operator, 2027-01-01)

Option (a): a bundle keeps a build-time plugin that gives each engine its path, because `import.meta.url` in a bundle is the chunk's URL. The smoke criterion no longer asks for `importMetaPaths` to be removed.

trails#11999 already registers engines with `import.meta.url`. Check the other two criteria against main first, and close the story if both are met.
