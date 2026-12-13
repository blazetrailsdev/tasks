---
title: "mini-magick-fails-to-load-in-workerd"
status: draft
updated: 2026-12-13
rfc: "0286-zeitwerk-native-js-vite-ssr-plugin"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Found in review of trails#11388, by running a `cloudflare-worker` bundle in workerd (wrangler 4.171.1). `@blazetrails/mini-magick` raises as it loads there: `Configuration.extended` (`packages/mini-magick/lib/configuration.ts:101`, `base.tmpdir = Dir.tmpdir()`; mini_magick's `lib/mini_magick/configuration.rb`) raises `ArgumentError` "could not find a temporary directory", because workerd's `/tmp` is world-writable without the sticky bit, which `Dir.tmpdir` refuses as Ruby does. The single-file bundle evaluates every module at load, so the whole Worker fails to start.

trails#11388 therefore leaves `mini-magick` out of the Worker target (`MINI_MAGICK`, `packages/vite-plugin-trails/lib/plugin.ts`), so `ActiveStorage.MINIMAGICK_AVAILABLE` is false there. It shells out to ImageMagick, and workerd has no child processes.

## Acceptance criteria

- The operator rules that `mini_magick` is unavailable in workerd and the receipt becomes `PERMANENT` against that ruling, or the package loads in a Worker bundle and the exclusion is deleted.
- `Dir.tmpdir` in workerd is decided: `Tempfile` needs it for uploads whether or not `mini-magick` is loaded.
