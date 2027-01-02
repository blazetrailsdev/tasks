---
title: "scaffold writes the filters of a controller"
status: in-progress
updated: 2027-01-02
rfc: "0394-rails-app-migration-parity"
cluster: app-tooling
packages: ["app-parity"]
deps: []
deps-rfc: []
est-loc: 90
priority: null
pr: trails#12230
claim: "2027-01-02T19:39:38Z"
assignee: "gem-map-covers-timeout-and-cgi"
blocked-by: null
closed-reason: null
---

## Context

```ruby
class BooksController < ApplicationController
  before_action :authenticate_user!
  def new; end
end
```

`trails-parity scaffold` writes this class with `new()` only. The README says that the filters
of a controller class are not written (`packages/app-parity/README.md:228`), but neither the
written file nor the command's output does. The report counts each filter as missing, yet a
person who fills in the bodies and runs the app gets actions without their authentication.

The filters are already extracted (`packages/app-parity/lib/app-compare.ts:387-389`), and those
in a concern are already scaffolded.

## Acceptance criteria

- [ ] Each filter the `controllers` level counts is written in the class's static block, in
      source order, with its `only`, `except`, `if` and `unless`, `skip_` and `prepend_` forms
      included.
- [ ] A filter with a block or an argument that is no literal is written so that it throws
      `NotImplementedError` when it runs, or as a `TODO` that names its line. None is dropped
      without a word.
- [ ] A scaffolded controller with literal filters scores them all on the `controllers` level,
      and type-checks.
- [ ] The README describes what is written.
