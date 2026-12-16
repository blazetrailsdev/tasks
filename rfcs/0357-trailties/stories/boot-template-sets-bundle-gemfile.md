---
title: "boot-template-sets-bundle-gemfile"
status: in-progress
updated: 2026-12-16
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11513
claim: "2026-12-16T21:47:59Z"
assignee: "boot-template-sets-bundle-gemfile"
blocked-by: null
closed-reason: null
---

## Context

Rails' app template `config/boot.rb` begins with
`ENV["BUNDLE_GEMFILE"] ||= File.expand_path("../Gemfile", __dir__)`
(`vendor/rails/v8.1.4.1/railties/lib/rails/generators/rails/app/templates/config/boot.rb.tt:1`).
trails' `packages/trailties/lib/generators/trails/app/templates/config/boot.ts.tt` is a
comment only, so a generated app booted from another working directory makes
`Bundler.defaultGemfile` (`find_gemfile`, `vendor/ruby/v3.3.11/lib/bundler/shared_helpers.rb:248-252`,
ported in trails#11513) find the wrong `package.json`, and `Bundler.require` skips the app's gem ports.
trails#11513 fixed `examples/twitter-clone/config/boot.ts` by hand:

```ts
import { env, File, setEnv } from "@blazetrails/ruby-compat";

setEnv(
  "BUNDLE_GEMFILE",
  env.BUNDLE_GEMFILE ?? File.expandPath("../package.json", import.meta.dirname),
);
```

## Acceptance criteria

- `boot.ts.tt` emits that line, as `boot.rb.tt:1` does.
- The app-generator snapshots and `examples/chatter/config/boot.ts` are regenerated or updated to match.
- `examples/twitter-clone/config/boot.ts` matches the template output.
