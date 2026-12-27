---
title: "Campfire: Opengraph::Metadata includes Fetching instead of extending its class methods"
status: done
updated: 2026-12-27
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 15
priority: 2
pr: trails#11909
claim: "2026-12-26T23:59:20Z"
assignee: "playground-dropped-worker-script-runs-on-a-copy"
blocked-by: null
closed-reason: null
---

## Context

The port of `Fetching` is a plain object, `export const Fetching = { ClassMethods }` (`examples/chat/app/models/opengraph/metadata/fetching.ts:90`), not a `defineModule` concern. `vendor/campfire/v1.5.13/app/models/opengraph/metadata.rb:6` calls `include Fetching`, a concern (`app/models/opengraph/metadata/fetching.rb`). The port calls `extend(this, Fetching.ClassMethods)` instead (`examples/chat/app/models/opengraph/metadata.ts`), so the class does not have the module among its ancestors and `trails-parity models` reports the `include` as missing. A concern is included with `include(this, X)`, which extends its class methods as `ActiveSupport::Concern#append_features` does (`vendor/rails/v8.1.4.1/activesupport/lib/active_support/concern.rb:129`). See `docs/porting/modules.md`, "Module mixins".

## Acceptance criteria

- [ ] `Opengraph::Metadata` calls `include(this, Fetching)`, the direct `extend` is gone, and `fromUrl` still works through the included concern.
- [ ] The `models` surface matches `Opengraph::Metadata include Fetching`.
