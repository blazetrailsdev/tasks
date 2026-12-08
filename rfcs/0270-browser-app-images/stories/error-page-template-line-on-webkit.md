---
title: "Error page shows the template line on WebKit (templates loaded by URL)"
status: in-progress
updated: 2026-12-08
rfc: "0270-browser-app-images"
cluster: null
packages: [browser-runtime, website]
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11268
claim: "2026-12-08T18:24:29Z"
assignee: "error-page-template-line-on-webkit"
blocked-by: null
closed-reason: null
---

## Context

The non-V8 stack work (Location parses `name@url:line:col`) makes the error page name the template line on Firefox. WebKit still cannot: JavaScriptCore drops the `//# sourceURL=` of both `new Function` and indirect `eval` code from `Error#stack` frames (probed with Playwright WebKit 2287: frames read `inner@` with no URL; `error.line` is set but `error.sourceURL` is null). `packages/browser-runtime/lib/template-compiler.ts:74-78` compiles each `.tse` with `new Function(... //# sourceURL=${url})`, so `templateStack` (`packages/trails-tsc/lib/plugins/tse.ts`) finds no frame to rewrite. The smoke (`packages/website/playground/scripts/smoke.mjs`, "where line #1 raised") is gated off on webkit.

## Acceptance criteria

- [ ] Templates are loaded so WebKit frames carry a URL (e.g. a `blob:` script or module per compiled template), and `templateStack` maps those frames.
- [ ] The smoke's error-page line assertions run on webkit too, with the webkit gate removed.
- [ ] The root CLAUDE.md "A non-V8 stack" bullet drops its WebKit caveat.
