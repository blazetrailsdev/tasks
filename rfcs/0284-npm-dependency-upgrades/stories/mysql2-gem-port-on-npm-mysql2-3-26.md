---
title: "Make the mysql2 port and adapter work on npm mysql2 3.26"
status: in-progress
updated: 2026-12-21
rfc: "0284-npm-dependency-upgrades"
cluster: runtime-libs
packages: ["mysql2", "activerecord"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11692
claim: "2026-12-21T22:49:35Z"
assignee: "mysql2-gem-port-on-npm-mysql2-3-26"
blocked-by: null
closed-reason: null
---

## Context

The 2026-12-08 sweep (trails#11286) moved the npm `mysql2` from 3.19.0 to
3.26.1, which the `^3.18.2` ranges allowed. The MariaDB lane then failed two
tests on both shards that run them:

- `packages/mysql2/test/client.test.ts:347-351`, "should raise an error when a
  non-existent file is loaded": `client.query("LOAD DATA LOCAL INFILE
'this/file/is/not/here' …")` resolves `null` instead of rejecting with
  `Mysql2::Error`.
- `packages/activerecord/test/cases/adapters/mysql2/mysql2-adapter-perform-query.trails.test.ts:105-121`,
  "closes the statement when an unprepared bound query raises": the session's
  `Com_stmt_close` rises by 2 (expected 6 to be 5), not 1.

The sweep narrowed the range to `>=3.18.2 <3.20.0` (locked 3.19.1) in
`package.json`, `examples/chatter/package.json`, `packages/mysql2/package.json`
(dev and peer) and `packages/activerecord/package.json` (peer). Which release
between 3.20 and 3.26 changed each behaviour is not known. Two generators still
scaffold `"mysql2": "^3.18.2"` (`packages/activerecord-cli/lib/init.ts:73` and
trailties' db-system templates, asserted at
`packages/trailties/test/generators/db-system-change-generator.test.ts:107`), so
a newly generated app installs 3.26; that literal is covered by
`generator-templates-follow-the-workspace-dependency-versions` and must move
with this story's range.

## Acceptance criteria

- [ ] The release that changed each behaviour is identified from mysql2's
      changelog or a bisect over 3.20 to 3.26.
- [ ] `Mysql2::Client#query` raises for a missing `LOCAL INFILE` file on the new
      version, as the gem does, without editing the Rails-named test.
- [ ] An unprepared bound query that raises closes its statement exactly once.
- [ ] The dev and peer ranges, and the scaffolded literals, admit 3.26.x and
      exclude any version the port does not work on; the MariaDB lane is green.
