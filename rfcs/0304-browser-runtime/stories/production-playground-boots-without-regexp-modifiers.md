---
title: "production-playground-boots-without-regexp-modifiers"
status: draft
updated: 2026-12-26
rfc: "0304-browser-runtime"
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

Found while verifying trails#11898. No Rails counterpart: this is the playground's runtime.

`packages/browser-runtime/lib/regexp-modifiers.ts:112` (`installRegExpModifiers`) rewrites regular
expressions with modifier groups, `(?i:...)`, for browsers without them, such as Safari before 26.
`REGEXP_MODIFIERS=off` in `packages/website/playground/scripts/smoke.mjs:89` imitates one.

That mode passes on the dev server, the only place CI runs it
(`.github/workflows/playground.yml`, "Smoke without regex modifier groups"). On a production build
the blog does not boot, in Chromium or in Firefox:

    Boot failed: SyntaxError: Invalid regular expression: unrecognized character after (?

To reproduce, from `packages/website/playground`:

    pnpm exec vite build --base /playground/ --outDir /tmp/dist --emptyOutDir
    REGEXP_MODIFIERS=off DIST=/tmp/dist BASE=/playground/ node scripts/smoke.mjs

The cause is not known. One possibility is that the bundle's chunk order runs a module that builds
such an expression before the shim is installed. It has not been checked in a real Safari 25 or
earlier. The deployed site is a production build, so it may not boot there.

## Acceptance criteria

- [ ] The commands above boot the blog, the Devise gallery and chat.
- [ ] CI checks a production build without modifier groups, or a test covers the cause.
