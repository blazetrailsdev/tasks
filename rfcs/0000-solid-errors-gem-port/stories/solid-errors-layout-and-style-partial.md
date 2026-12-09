---
title: "Port the dashboard layout and its stylesheet partial"
status: draft
updated: 2026-12-09
rfc: "0000-solid-errors-gem-port"
cluster: solid-errors-dashboard
packages: ["solid-errors"]
deps: ["solid-errors-routes-and-errors-controller"]
deps-rfc: []
est-loc: 1560
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC §8. This story is over the 700-line ceiling because one file is a
1,378-line compiled stylesheet copied verbatim; the RFC sets `max-est-loc` for
it.

- `vendor/solid_errors/v0.9.1/app/views/layouts/solid_errors/application.html.erb:1-140`:
  `csrf_meta_tags` and `csp_meta_tag` (`:5-6`); `render
"layouts/solid_errors/style", nonce: content_security_policy_nonce` (`:8`);
  a "← Back to main app" link shown `if defined?(main_app.root_path)`
  (`:12-14`); `content_for?(:content) ? yield(:content) : yield` (`:15`); the
  flash `notice` and `alert` blocks (`:26-40`); and one inline
  `<script nonce="…">` (`:43-138`) holding `fadeOut`, the flash dismissal, the
  backtrace application / full toggle, and the copy-markdown button.
- `vendor/solid_errors/v0.9.1/app/views/layouts/solid_errors/_style.html.erb:1-1378`:
  one `<style nonce="…">` tag holding compiled Tailwind CSS. The nonce is its
  only dynamic part.

`packages/actionmailbox/app/views/layouts/trails/conductor.html.tse` is the
nearest ported layout, and `packages/actionmailbox/package.json`'s
`build:templates` is the build step.

## Acceptance criteria

- [ ] The templates are `app/views/layouts/solid-errors/application.html.tse`
      and `app/views/layouts/solid-errors/_style.html.tse` (RFC §8), the
      controller declares `layout("solid-errors/application")`, and the
      layout renders `"layouts/solid-errors/style"`.
- [ ] The CSS between the `<style>` tags is byte-identical to the gem's. A
      test compares the rendered partial, less the nonce attribute, with the
      vendored file, where `vendor/` is populated, and is skipped in the lane
      that has no vendor tree.
- [ ] The inline script's JavaScript is byte-identical to the gem's.
- [ ] Any character the `.tse` compiler treats specially inside the CSS or
      the script (a `<%`, a backtick, `${`) is escaped so the output is
      unchanged; the PR body lists what needed escaping.
- [ ] The partial's local is `nonce`, passed by the layout; both the
      `<style>` and the `<script>` carry it when the app has a CSP nonce
      generator and omit the attribute's value when it has none, as Rails
      renders `nonce=""`. Pin which.
- [ ] `defined?(main_app.root_path)` is ported as a check that the host app
      has a root route; with none, the link is absent and nothing raises.
- [ ] `content_for?(:content) ? yield(:content) : yield` keeps both arms.
- [ ] `package.json`'s `build:templates` copies `app/views` to
      `dist/app/views` and compiles it, and the engine finds the views in
      both the source tree (tests) and `dist` (a published install).
- [ ] A `.trails.test.ts` renders the layout around a stub body in the dummy
      app and asserts the CSRF and CSP meta tags, the back link, a flash
      notice and a flash alert.

## Definition of done

Regenerating the stylesheet with Tailwind, or trimming it, does not close this
story: the file is copied.

## Verification

```sh
pnpm vitest run packages/solid-errors/test/layout.trails.test.ts
pnpm --filter @blazetrails/solid-errors build
```
