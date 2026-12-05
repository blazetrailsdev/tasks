---
title: "Move production's ringo-readonly onto docs/deploy.md's recipe and drop its DNS record"
status: draft
updated: 2026-12-05
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trailmap#248 rewrote docs/deploy.md's ringo-readonly recipe and checked it on a scratch app, but production predates it: `dokku storage:list ringo-readonly` still shows `/home/dokku/ringo-readonly/default.conf:/etc/nginx/conf.d/default.conf:ro`, and `dokku dns:records:get ringo-readonly.deanoftech.com A` still returns the Route53 record that `apps:create` made. On dokku 0.38.34, `apps:create` writes that record even though `dns:apps:report` says the app is not DNS-managed.

## Acceptance criteria

- Run the "Production predates this recipe" migration in docs/deploy.md on the box: the conf in `ringo-readonly-conf`, the directory mounted, the DNS record deleted, `proxy:disable`, `nginx -t` passing in the container, and a labelled preview still reading ringo through it.
- Delete the doc's "Production predates this recipe" section, which then describes nothing.
