---
title: "Move 151 files off the bare ruby-compat specifier: thor group"
status: in-progress
updated: 2026-12-03
rfc: "0267-ruby-compat-dispatch-cost-and-structure-guards"
cluster: guards
packages:
  [
    thor,
    chronic,
    jwt,
    rackup,
    trails-tsc,
    rack-cache,
    jbuilder,
    fugit,
    et-orbi,
    mysql2,
    browser-runtime,
    libxml-ruby,
    rack-cors,
    builder,
    tse-compiler,
    rack-proxy,
    listen,
    vitest-matchers,
    raabro,
    html-sanitizer,
  ]
deps: [restrict-bare-ruby-compat-import-in-package-lib]
deps-rfc: []
est-loc: 604
priority: null
pr: trails#11032
claim: "2026-12-03T04:26:44Z"
assignee: "barrel-migration-tail"
blocked-by: null
closed-reason: null
---

## Context

Files in `packages/<pkg>/lib` with a runtime `from "@blazetrails/ruby-compat"` import, counted on trails `b93373ccb0`: thor 27, chronic 26, jwt 17, rackup 11, trails-tsc 8, rack-cache 8, jbuilder 8, fugit 7, et-orbi 6, mysql2 6, browser-runtime 6, libxml-ruby 5, rack-cors 4, builder 3, tse-compiler 2, rack-proxy 2, listen 2, vitest-matchers 1, raabro 1, html-sanitizer 1. 151 files.

RFC 0192 moved the core packages onto subpaths and built the tools: `scripts/boot-graph/scc-map.json` maps every barrel export to its owning `dist` module, and the 0192 migration PRs (trails#10836, trails#10844) are the codemod's worked examples. `migrate-the-remaining-packages-off-the-ruby-compat-barrel` is `done` with these packages still on the barrel.

## Acceptance criteria

- [ ] `git grep -l 'from "@blazetrails/ruby-compat"' -- <each package>/lib` is empty for every package above, outside generator templates and `import type`.
- [ ] Each import names the owning subpath from `scc-map.json`. A `declare module "@blazetrails/ruby-compat"` augmentation that cannot move (the `NetModule` ones in `mail` and `net-smtp`, per the 0192 story) is listed in the PR body.
- [ ] The packages are added to the enrolled list of `restrict-bare-ruby-compat-import-in-package-lib`.
- [ ] `pnpm typecheck` and each package's own tests pass; `pnpm tsx scripts/boot-graph/measure.mts` does not raise ruby-compat's count.

## Notes

Mechanical: an import rewrite per file, no behaviour change. Re-count before starting; the tree moves.
