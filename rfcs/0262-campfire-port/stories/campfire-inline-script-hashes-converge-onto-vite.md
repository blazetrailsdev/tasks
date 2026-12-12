---
title: "campfire-inline-script-hashes-converge-onto-vite"
status: in-progress
updated: 2026-12-12
rfc: "0262-campfire-port"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11378
claim: "2026-12-12T13:37:56Z"
assignee: "addressable-uri-idna-normalize-origin-and-equality"
blocked-by: null
closed-reason: null
---

## Context

Campfire's `InlineScriptHashes` (`vendor/campfire/v1.5.13/app/controllers/concerns/inline_script_hashes.rb`)
narrows `script-src` from `'self'` to the asset directory the importmap's URLs point into, plus the inline
importmap and entry-point script by SHA-256 hash, so a file uploaded to this origin cannot load as a script.
trails serves JavaScript with Vite, not importmap (CLAUDE.md, "importmap-rails and propshaft are out of
scope"), and `examples/campfire/app/controllers/concerns/inline-script-hashes.ts` only adds Vite's script
origins: it keeps `'self'` and allows no directory or hash, so the upload protection the concern exists for
is missing.

Eight tests in `vendor/campfire/v1.5.13/test/integration/content_security_policy_test.rb` exercise that
narrowing and are unported: "enforcing policy allows exactly the inline scripts the page carries", "scripts
may load from a configured asset host, however it's written", "an asset host whose path contains the asset
directory is limited to the directory it serves", "the sign-in page is limited to the asset directory too",
"scripts are limited to the asset directory under a relative root", "this origin's sources keep a
non-default port and take the page's scheme", "uploads can't load as scripts", and "the escape hatch boots
without a policy" (a `bin/rails runner` subprocess). The two that don't depend on it are ported in
`examples/campfire/test/integration/content-security-policy.test.ts`.

## Acceptance criteria

- `InlineScriptHashes` converges onto the Vite build: `script-src` drops `'self'`, allows the Vite output
  directory the page's script and modulepreload URLs point into (honouring asset host and relative URL root),
  and hashes any inline script the layout emits, with `worker-src` as upstream.
- The eight tests are ported against the Vite equivalents (importmap-only assertions take the Vite manifest's
  URLs, per CLAUDE.md's ruling), and pass.
