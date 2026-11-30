---
title: "Nav links to ringo-backed pages skip Turbo hover prefetch"
status: done
updated: 2026-11-29
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trailmap#223
claim: "2026-11-29T22:58:27Z"
assignee: "activestorage-root-import-before-engine-memoizes-unprefixed-blob-table"
blocked-by: null
closed-reason: null
---

Turbo 8 prefetches a link on hover. trailmap#220 turned that off inside the
dashboard's redrawn lists, but every page's nav still prefetches the pages
that read ringo server-side when rendered:

- `Sessions`: `app/controllers/sessions-controller.ts` reads ringo's session
  index and archives, and `/sessions/pane` reads up to 2 MiB of pane log.
- `Audits`: `app/controllers/audits-controller.ts` is ported from ringo's
  `webhook/audits.go` and reads reports through it.
- `Deploys`: check whether it reads ringo too.

Moving the pointer across the nav (layout `app/views/layouts/application.html.tse`,
`navItems`) costs ringo one read per link, from every open tab, with Turbo's
10 s prefetch cache as the only limit.

Expected: a nav link to a ringo-backed page carries `data-turbo-prefetch="false"`,
decided from one list in the layout, in both apps (the Rails layout too). Links
to pages served from the tasks or hub databases keep prefetch. A view test
asserts which nav links opt out.

Acceptance:

- Hovering Sessions/Audits (and Deploys, if it reads ringo) sends no request.
- RFCs/Backlog/Packages still prefetch.
- The trails layout and the Rails layout match.
