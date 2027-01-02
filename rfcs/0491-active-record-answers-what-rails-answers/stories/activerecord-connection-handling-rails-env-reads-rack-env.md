---
title: "activerecord: ConnectionHandling TRAILS_ENV reads NODE_ENV in Rails' RACK_ENV slot"
status: in-progress
updated: 2027-01-02
rfc: "0491-active-record-answers-what-rails-answers"
cluster: configuration-and-errors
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

`ActiveRecord::ConnectionHandling::RAILS_ENV` is
`(Rails.env if defined?(Rails.env)) || ENV["RAILS_ENV"].presence || ENV["RACK_ENV"].presence`
(`vendor/rails/v8.0.5.2/activerecord/lib/active_record/connection_handling.rb:6`).
trails' `TRAILS_ENV` (`packages/activerecord/lib/connection-handling.ts:375-378`) reads
`NODE_ENV` in the `RACK_ENV` slot. The operator ruled to converge on `RACK_ENV`, and
trails#10811 did so for trailties' `Command.environment`, `resolveEnv`, `Info` and
`Engine::Configuration`; this is the one remaining framework read.

## Acceptance criteria

- [ ] `TRAILS_ENV` reads `presence(getEnv("RACK_ENV"))` where it reads `NODE_ENV`.
- [ ] activerecord tests that set or clear `NODE_ENV` to mean the env set `RACK_ENV` instead.

## Re-checked 2027-01-01

Against trails `00ffb1e3a4`. Read in the code, not run. Where this note and the text above disagree, this note is current.

`connection-handling.ts:387` still reads `NODE_ENV`.
