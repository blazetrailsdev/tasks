---
title: "plan gems does not credit a call an unported superclass may answer"
status: in-progress
updated: 2027-01-02
rfc: "0394-rails-app-migration-parity"
cluster: app-tooling
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12230
claim: "2027-01-02T19:39:38Z"
assignee: "gem-map-covers-timeout-and-cgi"
blocked-by: null
closed-reason: null
---

## Context

`SchemasController < Scimitar::SchemasController` calls `render json: params[:name]`. The
superclass is in a gem with no port. `trails-parity plan gems` then credits `render` to
`jsonapi-renderer` and `params` to `ethon`, when the app has those gems, because each defines a
method of that name. The code names neither gem, and both move up the port order.

Readiness cannot resolve a bare call under a superclass it does not know, so `call`
(`packages/app-parity/lib/gem-order.ts`, the `receiver === null` line) falls back to every
unported gem that defines the name.

## Acceptance criteria

- [ ] A bare call in a class whose ancestors include a class or module of an unported gem is not
      credited to a different gem by its name alone. It counts for the gem of that ancestor when
      the gem defines the method, else for none.
- [ ] Where the gem's source is installed and its class descends from a Rails class, a Rails
      method such as `render` counts for no gem.
- [ ] A bare call to a method a gem adds everywhere, such as `with_retries`, still counts in a
      class without such an ancestor.
- [ ] A test has the example above.
