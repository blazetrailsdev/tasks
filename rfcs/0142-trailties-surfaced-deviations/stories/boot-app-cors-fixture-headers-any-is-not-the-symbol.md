---
title: "boot-app-cors-fixture-headers-any-is-not-the-symbol"
status: draft
updated: 2026-12-08
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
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

`packages/trailties/test/fixtures/boot-app/config/initializers/cors.ts` passes `headers: "any"` to `resource`. rack-cors reads the Symbol `:any` as "allow every request header" (`vendor/rack-cors/v3.0.0/lib/rack/cors/resource.rb:23-26`, `:92`); a Ruby Symbol whose Symbol-ness is observable is a colon-leading string in trails, and `packages/rack-cors/lib/cors/resource.ts` matches `":any"`. The String `"any"` is a header literally named `any`, so a preflight carrying `Access-Control-Request-Headers` is denied. Found in trails#11266, where the lexxy dummy's copy of this initializer failed its preflight until it was written `":any"`.

## Acceptance criteria

- The boot-app fixture writes `headers: ":any"`, and any test that exercises it sends `Access-Control-Request-Headers` and gets the allow headers back.
- `ResourceOptions["headers"]` in `packages/rack-cors/lib/cors/resource.ts` types the `":any"` literal so the bare string is not silently accepted as the wildcard by a reader.
