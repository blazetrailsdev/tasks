---
title: "ruby-compat: string/each, uri/rfc2396-parser and uri/rfc3986-parser throw TDZ as plain-node entry modules"
status: closed
updated: 2026-12-01
rfc: "0154-ruby-compat-surfaced-deviations"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 80
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "shipped: string/each, uri/rfc2396-parser, uri/rfc3986-parser, uri/common and uri/generic each import as a plain-node entry module on trails b93373ccb0, and scripts/ruby-compat-entry-modules.test.ts (trails#8995) sweeps every dist module in CI. uri/common and uri/generic still import each other; the read is deferred and parity:import-cycles reports no hazard."
---

## Context

Surfaced by `psych-restricted-class-loader-and-no-alias-ruby` (trails#8508),
whose entry-module sweep found them already failing on `main`.

CLAUDE.md § "Call-time constant resolution" requires that a built module load
as a plain-node entry module, because a vitest run enters the funnel module
first and masks a TDZ. Three built ruby-compat modules do not, on `main` at
`d1c3d8bad0` and unchanged by trails#8508:

    $ cd packages/ruby-compat && node -e "import('./dist/string/each.js')"
    ReferenceError: Cannot access 'EACH_METHODS' before initialization
    $ node -e "import('./dist/uri/rfc2396-parser.js')"
    ReferenceError: Cannot access 'RFC2396Parser' before initialization
    $ node -e "import('./dist/uri/rfc3986-parser.js')"
    ReferenceError: Cannot access 'RFC3986Parser' before initialization

Sources: `packages/ruby-compat/src/string/each.ts`,
`packages/ruby-compat/src/uri/rfc2396-parser.ts`,
`packages/ruby-compat/src/uri/rfc3986-parser.ts`. Each is read at module scope
by a module it imports, directly or through a cycle. MRI has no counterpart
failure: `require 'uri/rfc2396_parser'` loads on its own
(`vendor/ruby/v3.3.11/lib/uri/rfc2396_parser.rb`), as does
`uri/rfc3986_parser.rb`.

## Acceptance criteria

- [ ] Each of the three built modules imports as a plain-node entry module.
- [ ] The cycle is broken at the edge that closes it (a call-time read where
      Ruby resolves the constant at call time), not by a guard at the read.
- [ ] A sweep importing every `packages/ruby-compat/dist/**/*.js` as entry
      module reports no failure.
- [ ] `dist/uri/common.js` and `dist/uri/generic.js` also load as entry modules
      (absorbed from `uri-rfc3986-parser-entry-module-tdz`: `uri/rfc3986-parser.ts`
      imports `URI` / `InvalidURIError` from `uri/common.ts`, which holds
      `RFC3986_PARSER = RFC3986_Parser.new` and imports the parser back), and
      `packages/ruby-compat/src/uri*.test.ts` stay green.
