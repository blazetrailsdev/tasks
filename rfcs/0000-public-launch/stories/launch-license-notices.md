---
title: "Licences: every package meets its upstream licence's terms: notice, licence text, NOTICE file, change statement, SPDX field"
status: draft
updated: 2026-12-03
rfc: "0000-public-launch"
cluster: packaging
packages: ["scripts"]
deps: [launch-package-readiness-gate]
deps-rfc: []
est-loc: 200
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

RFC § 4 item 2 and Open question 5. A port is a translation of its upstream, so the upstream copyright notice travels with it. Today `packages/actionpack/LICENSE` names only "Dean Marano and Trails contributors"; Rails' `MIT-LICENSE` (`vendor/rails/v8.0.5.2/actionpack/MIT-LICENSE`) is not carried. Eight upstreams are not plain MIT: addressable and msgpack (Apache-2.0), marcel (MIT and Apache-2.0), pg (BSD-2-Clause), sqlite3 (BSD-3-Clause), date and net-smtp (Ruby or BSD-2-Clause), and ruby-compat (MRI and racc: Ruby or BSD-2-Clause).

## Acceptance criteria

- [ ] A script writes each package's `LICENSE` from the trails notice plus the upstream licence file(s) under `vendor/<source>/<version>/`, so a vendor bump refreshes it; `ruby-compat` carries MRI's `BSDL` / `COPYING`, and `nokogiri` its `LICENSE-DEPENDENCIES.md`.
- [ ] Each `package.json` `license` is the SPDX expression the owner rules in Open question 5 (for example `MIT AND Apache-2.0`).
- [ ] Apache-2.0 ports (`addressable`, `msgpack`, marcel's data) carry the upstream `NOTICE` file where one exists, and every ported file keeps a header naming the upstream file it was changed from.
- [ ] `sqlite3`'s README and package metadata make no claim of endorsement by the sqlite3-ruby authors (BSD-3-Clause clause 3).
- [ ] The repo-level `LICENSES.md` gains a per-package table, and states that the ported Rails tests carry Rails' MIT notice.
- [ ] `LICENSES.md` and the website state that trails (the framework and tooling packages) is MIT, and list the gem and Ruby ports (`ruby-compat`, `date`, `net-smtp`, `marcel`, `msgpack`, `addressable`, `pg`, `sqlite3`) as dependencies under their own licences (RFC Open question 5).
- [ ] Blocked on the owner's ruling (and the lawyer review it recommends) before any package is published.
