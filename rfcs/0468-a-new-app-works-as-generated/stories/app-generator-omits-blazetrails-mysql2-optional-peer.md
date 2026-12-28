---
title: "app-generator-omits-blazetrails-mysql2-optional-peer"
status: in-progress
updated: 2026-12-28
rfc: "0468-a-new-app-works-as-generated"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: trails#11991
claim: "2026-12-28T19:15:54Z"
assignee: "app-generator-omits-blazetrails-mysql2-optional-peer"
blocked-by: null
closed-reason: null
---

## Context

`trails new -d mysql` (`packages/trailties/lib/generators/database.ts:71-73`, `app-base.ts` `TRAILS_PACKAGES`) and `ar new --driver mysql2` (`packages/activerecord-cli/lib/new.ts:11`) add only npm `mysql2`. Since trails#11325, `Mysql2Adapter` reaches MySQL only through `@blazetrails/mysql2`, and activerecord no longer peer-depends on npm `mysql2`. `@blazetrails/mysql2` declares `mysql2` as an _optional_ peer, so a generated app needs both packages. Rails adds one gem, `mysql2`, which is the whole client (`vendor/rails/v8.1.4.1/railties/lib/rails/generators/database.rb:150`). This is the mysql2 sibling of `app-generator-omits-blazetrails-pg-optional-peer`.

## Acceptance criteria

- `trails new -d mysql` and `ar new --driver mysql2` add both `@blazetrails/mysql2` and `mysql2`.
- A generator test asserts both packages are in the generated `package.json`.
