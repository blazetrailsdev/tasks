---
title: "The visibility gate reads Rails' private # :doc: methods as public"
status: in-progress
updated: 2026-12-27
rfc: "0423-parity-one-stack"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: trails#11960
claim: "2026-12-27T17:40:00Z"
assignee: "alias-takes-its-targets-visibility-in-rails-api"
blocked-by: null
closed-reason: null
---

## Context

`parity:api:visibility` (trails#11928) reads each Ruby method's visibility from
`rails-api.json`. `packages/parity/lib/api-compare/extract-ruby-api.rb:583-586`
collects every name whose `def` line carries `# :doc:`, and lines 1137 and 1201
record that name as `public`, for the website docs and the privates manifest.
In Ruby the method is still private. The comment has no effect on the language.

Two results are wrong because of it:

- **The gate misses rows.** A `private` + `# :doc:` Rails method ported public
  and untagged is not counted. `vendor/rails/v8.1.4.1` has 197 `def` lines with
  `# :doc:` under `lib` and `app`. How many of them are ported public was not
  measured.
- **`--report` has false advisory rows.** 85 of its 511 rows say a correct port
  is too narrow. `Channel::Base#subscribed` is private at
  `vendor/rails/v8.1.4.1/actioncable/lib/action_cable/channel/base.rb:227`
  (`private` at line 223), its port is `protected`, and the row says Ruby has it
  public. `clear_action_methods!` (line 149) and `reject` (line 271) are the same.

The advisory list has a second false class. A bare-name row (309 of the 511
rows) is often an unexported function that is mixed in as a
public member: `stopAllStreams` in
`packages/actioncable/lib/channel/streams.ts:113` is assigned to the module at
line 209, and is public there as in Rails (`channel/streams.rb:137`).

`@current_doc_methods` is also keyed on the name alone for a whole file, so one
tagged `def` makes every same-named method in that file public.

## Acceptance criteria

- [ ] `rails-api.json` keeps Ruby's own visibility for a `# :doc:` method, with
      the documentation override in a separate field. The website docs and the
      privates manifest read that field and do not change.
- [ ] `lint-visibility.ts` compares against Ruby's visibility, and a test covers a
      `private` + `# :doc:` method in both directions.
- [ ] The rows this uncovers are converged in the same PR where they fit. Marks
      only shrink, so a package that would grow is fixed, not raised.
- [ ] An unexported function assigned to a module's public section gives no
      advisory row.
