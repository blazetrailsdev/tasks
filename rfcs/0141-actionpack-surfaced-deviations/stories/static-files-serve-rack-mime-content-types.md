---
title: "Static files are served with Rack::Mime's content types (.webmanifest is text/plain)"
status: closed
updated: 2026-12-05
rfc: "0141-actionpack-surfaced-deviations"
cluster: null
packages: ["actionpack"]
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "invalid: Rack 3's Rack::Mime has no .webmanifest either; Rails also serves it text/plain (tandem SAME, trailmap#248)"
---

## Context

trailmap#248 serves `public/manifest.webmanifest`. The Rails twin answers it with `Content-Type: application/manifest+json` (Rack::Mime through ActionDispatch::Static); trails' static file server answers `text/plain`, so its MIME table is missing `.webmanifest` and probably more of Rack::Mime's list.

## Acceptance criteria

- trails' static file serving takes its content types from a port of `Rack::Mime::MIME_TYPES`, with a test that `.webmanifest` is `application/manifest+json`.
- trailmap's `rails/DEVIATIONS.md` entry for it is deleted on the bump.
