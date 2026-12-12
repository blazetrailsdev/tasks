---
title: "The plugin loads the application through Vite's module runner, and trails server picks it in development"
status: in-progress
updated: 2026-12-12
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: plugin
packages: ["trailties", "rackup"]
deps: ["import-meta-glob-supplies-the-autoload-imports"]
deps-rfc: []
est-loc: 600
priority: null
pr: trails#11369
claim: "2026-12-12T00:28:35Z"
assignee: "import-meta-glob-supplies-the-autoload-imports"
blocked-by: null
closed-reason: null
---

## Context

`Rails::Command::ServerCommand#perform` does `require APP_PATH`
(`vendor/rails/v8.0.5.2/railties/lib/rails/commands/server/server_command.rb:139`)
and hands `Rails.application` to the server. In trails that load is Node's:
`bin/trails` sets the app path
(`packages/trailties/lib/generators/trails/app/templates/bin/trails.tt`) and
the command imports it, so by the time `DevServer.run(app, options)`
(`server/dev-server.ts:35-46`) is called the application's modules are in
Node's graph and Vite never sees them. `trailsPlugin` takes that `app`
(`server/vite-plugin.ts:6-8`).

For Vite's graph to be the application's graph, the load has to go through
the server environment's runner. `vite-ssr-runner-spike` settles the
`external` setting and how to stop Vite re-running the entry.

## Acceptance criteria

- [ ] The plugin defines a server environment and loads `config/environment`
      through its runner, and builds its Rack handler after that import.
- [ ] Framework packages are external to the runner. The plugin leaves
      Vite's default where the framework resolves under `node_modules`, and
      sets `resolve.external: true` where it is workspace-linked (RFC
      § "Phase 0 findings", point 2). A test covers each case; the installed
      case uses packed tarballs of the workspace packages, not the registry.
- [ ] After the entry loads, the plugin compares the `Trails` the runner
      imported with its own and raises, naming the package, if they differ.
- [ ] The plugin's `hotUpdate` returns an empty list for the server
      environment, so a changed application file does not re-run the entry,
      and the watcher ignores `log/`, `tmp/`, `storage/` and `.trails/` by
      patterns anchored at the application root (point 3).
- [ ] In development, with the plugin in `vite.config.ts`, `trails server`
      does not import the application through Node before the handler runs.
      The place Rails `require`s `APP_PATH` keeps its position in
      `ServerCommand#perform`; the arm that defers it carries an
      `@inventedArm … — PERMANENT` receipt citing a new section of
      `packages/trailties/CLAUDE.md`, "The development host may be Vite's
      module runner", which this story writes with the ruling's date. The
      root `CLAUDE.md` bullets on `trails server` are not touched here; they
      stay true until `trails-new-app-runs-on-trails-server-alone`.
- [ ] `Rackup::Handler.default` (`packages/rackup/lib/handler.ts:89-99`) is not
      edited. Server mode is opt-in in this story: `trails server` selects
      `vite` only where the application's `vite.config.ts` turns the plugin's
      server mode on, and no template does. `-u node` serves with no Vite
      process or import.
- [ ] The loader and by-path loads go through the path-keyed table from
      `import-meta-glob-supplies-the-autoload-imports`, with its fallback to
      the host's `import`, so a package engine's models eager load
      (`ActionMailbox::InboundEmail`). An application that still sets
      `loader.importer` itself, as older templates do, boots the same way: the
      plugin's table takes precedence over it in server mode.
- [ ] Until `vite-hot-update-drives-the-reloader` lands, server mode runs
      with reloading off: `config.enableReloading` is false under it, and a
      changed file under an autoload root logs once that a restart is needed.
      No reload runs half-way through the Node resolve hook.
- [ ] `-p`, `-b`, `-e` and `--pid` behave as they do under the node handler;
      `trails server -e production` never imports the plugin.
- [ ] A WebSocket upgrade that is not `vite-hmr` still reaches the Rack
      handler (`server/vite-plugin.ts:24-39`, RFC 0177 story
      `trails-dev-server-forwards-upgrade-requests-to-rack-handler`).
- [ ] An error raised while the entry loads is reported once, with the
      application file's own path and line.

## Notes

`trails console`, `runner` and rake tasks keep loading through Node. They are
out of scope (RFC § "Non-goals").
