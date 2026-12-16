---
title: "format-false-route-id-extension-is-not-a-format"
status: closed
updated: 2026-12-16
rfc: "0291-actionpack"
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
closed-reason: "not a trails bug: Rails 8.1.4.1 registers :md and MimeNegotiation#formats falls back to the path extension under format: false, so trails matches Rails; trailmap sets request.format = :html in AuditsController (trailmap#277)"
---

**Repo:** trails (`packages/actionpack`, `ActionController::TestCase` and/or `ActionDispatch::Http::MimeNegotiation`).

## Context

trailmap's bump from 0.1.0-alpha0.8 to 0.1.0-alpha0.14 (trailmap `chore/bump-blazetrails-alpha0.14`) fails 8 tests in `test/controllers/audits-controller.test.ts`. They pass on alpha0.8, and the Rails twin passes the same cases. The route is:

```ts
this.resources("audits", { only: ["index", "show"], constraints: { id: AUDIT_SEGMENT }, format: false }, ...)
```

The tests call `tc.get("show", { params: { id: "older-audit-20260801T000000Z.md" } })`. On alpha0.14 this raises:

```text
ActionView::MissingTemplate: Missing template audits/index, application/index with {:locale=>[:en], :formats=>[:md], ...}
```

The `.md` at the end of the id is read as the request's format, although the route says `format: false` and no `format` param is passed. The likely candidate is `formatFromPathExtension` (`packages/actionpack/lib/action-dispatch/http/mime-negotiation.ts:70`) consulting the generated path where Rails would use the parameters.

## Acceptance criteria

- A trails test reproduces it. On a `format: false` resource whose id ends in a registered extension (`.md`, `.html`), `get("show", { params: { id: "a.md" } })` in `ActionController::TestCase` renders the html template, and so does a real request to `/audits/a.md`.
- Behaviour matches Rails 8.0.2 for both the TestCase and the request path, checked against vendor/rails.
- trailmap's audits tests pass on the alpha that carries the fix.
