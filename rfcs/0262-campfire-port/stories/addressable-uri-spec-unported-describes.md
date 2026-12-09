---
title: "Port the remaining addressable uri_spec describes (to_hash, Marshal round-trip)"
status: in-progress
updated: 2026-12-09
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 300
priority: null
pr: trails#11290
claim: "2026-12-09T13:03:44Z"
assignee: "action-text-content-load-hook-fires-before-to-prepare"
blocked-by: null
closed-reason: null
---

## Context

trails#11250 ported `Addressable::URI#to_hash` (`vendor/addressable/addressable-2.10.0/lib/addressable/uri.rb:2549-2560`). It added the spec example "should correctly convert to a hash" to the four describes already in `packages/addressable/test/uri-spec.test.ts`. Six describes in `uri_spec.rb` that contain that example are not ported at all, or only partly. They are still listed in `packages/addressable/parity.config.ts`'s unported rows:

- `'HTTP://www.w3.org/pub/WWW/TheProject.html'` (`uri_spec.rb:2772`)
- `'http://example.com/'` (`:3067`, partly ported)
- `'http://example.com?#'` (`:3143`)
- `'http://@example.com/'` (`:3179`)
- `'http://:@example.com/'` (`:3234`)
- `'HTTP://EXAMPLE.COM/'` (`:3266`)

Also unported: "is in a working state after being serialized with Marshal" (`uri_spec.rb:8471-8475`), which needs `Marshal.dump`/`load` of a URI checked against ruby-compat's Marshal.

## Acceptance criteria

- Each describe above is ported with its Rails example names verbatim, and its rows are deleted from `packages/addressable/parity.config.ts`.
- The Marshal round-trip example is ported, or ruby-compat's Marshal is fixed so it passes.
