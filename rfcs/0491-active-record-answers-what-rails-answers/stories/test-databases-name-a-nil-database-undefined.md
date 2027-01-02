---
title: "TestDatabases names a worker database undefined_<n> when the configuration has no database"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: schema-and-migrations
packages: ["activerecord"]
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#12200
claim: "2027-01-02T01:12:30Z"
assignee: "active-record-methods-take-a-ruby-compat-hash"
blocked-by: null
closed-reason: null
---

## Context

`TestDatabases` names each worker's database with a template literal: `packages/activerecord/lib/test-databases.ts:33` and `:45`, `` dbConfig._database = `${dbConfig.database}_${i}` ``. For a configuration with no database (a `url` that is unset, as trailmap's `hub` entry is without `HUB_DATABASE_URL`) JavaScript writes the name `undefined_3`.

Rails interpolates the same expression in `activerecord/lib/active_record/test_databases.rb` (`create_and_load_schema`), where a nil database becomes the empty string. The word "undefined" is never part of a database name there.

Found in the review of trailmap#309.

## Acceptance criteria

- A configuration whose `database` is nil gets the name Rails gives it, at both sites, using the existing string conversion helper (`rbObjAsString`).
- A test covers a configuration with no database.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

Both template literals are still there, now at `test-databases.ts:16` and `:41`.
