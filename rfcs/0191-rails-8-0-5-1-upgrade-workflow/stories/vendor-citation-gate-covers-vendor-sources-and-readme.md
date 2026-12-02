---
title: "The citation gate covers vendor/sources.ts and vendor/README.md, which vendor:recite skips"
status: in-progress
updated: 2026-12-02
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#10999
claim: "2026-12-02T02:26:36Z"
assignee: "vendor-citation-gate-covers-vendor-sources-and-readme"
blocked-by: null
closed-reason: null
---

## Context

`scripts/vendor-recite.ts:20` excludes the whole `vendor/` directory from
`pnpm vendor:recite` and from the `scripts/vendor-citations.test.ts` gate
("registry data, not citations"). But `vendor/sources.ts` and
`vendor/README.md` do hold citations: comments such as
`vendor/rails/v8.0.5.2/Gemfile.lock:465 resolves rake (13.3.0)` above a pin,
and the anchor paragraphs in the README. The Rails flip (trails#10554) left
21 of them at `vendor/rails/v8.0.2/…` for nine days with every gate green;
trails#10987 re-read them by hand. Most `Gemfile.lock` line numbers had moved,
three resolved versions had changed (zeitwerk, mini_magick, rake), and the
`secure_password.rb:160-161` citation already pointed at a blank line.

The same class of miss: `@inlinedFrom`-shaped fixture strings
(`rails/v8.0.2/…`, no `vendor/` prefix) in six tooling tests also survived
the flip, because the gate reads only real tags.

## Acceptance criteria

- [ ] `vendor/sources.ts` comments and `vendor/README.md` prose are inside the
      citation gate: a `vendor/<source>/<stale-version>/…` citation there reds
      `scripts/vendor-citations.test.ts`. The registry's own data (refs, the
      `versionDir` examples) stays excluded by a narrower rule than the whole
      directory.
- [ ] The runbook's flip step in `vendor/README.md` says these citations are
      re-read, not only re-versioned: a `Gemfile.lock:<line>` citation moves
      with every bump.
- [ ] A test covers a stale citation in `vendor/sources.ts` being flagged.
