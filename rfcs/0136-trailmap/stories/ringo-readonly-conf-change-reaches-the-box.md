---
title: "ringo-readonly: a merged conf change reaches the deployed proxy, or something says it has not"
status: draft
updated: 2026-12-28
rfc: "0136-trailmap"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

A change to `config/ringo-readonly/default.conf` reaches the deployed proxy only when someone copies it by hand (docs/deploy.md, "Production predates this recipe"). Nothing in `.github/workflows/` or `scripts/preview.sh` applies it or reports that the deployed copy is behind. `test/config/ringo-readonly.test.ts` checks the file against `FLEET_READS` only within the repository.

It is behind now. trailmap#307 added `cpu` to the allowlist (default.conf:35). On 2026-12-28, `docker exec ringo-readonly.web.1 grep -c '|cpu)' /etc/nginx/conf.d/default.conf` answered 0, so on every preview `/fleet/read/cpu` gets the proxy's 403 and the dashboard shows no CPU pill. Production does not use the proxy.

Related: `ringo-readonly-production-onto-the-new-recipe` migrates the mount once, and copying the conf there would bring in `cpu`. It does not stop the next change from lagging.

## Acceptance criteria

- [ ] The deployed proxy serves the allowlist on main, `cpu` included: a preview's dashboard shows the CPU pill.
- [ ] After a merge that changes `config/ringo-readonly/default.conf`, either the deploy applies it and checks it with `nginx -t` before restarting, or a check fails and names the difference.
- [ ] docs/deploy.md says which of the two happens.
