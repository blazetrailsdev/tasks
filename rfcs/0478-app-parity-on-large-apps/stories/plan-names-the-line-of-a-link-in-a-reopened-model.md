---
title: "plan names the line of a link that a reopened model declares"
status: in-progress
updated: 2026-12-31
rfc: "0478-app-parity-on-large-apps"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 25
priority: null
pr: trails#12103
claim: "2026-12-31T01:30:42Z"
assignee: "a-def-in-instance-eval-is-a-singleton-method"
blocked-by: null
closed-reason: null
---

## Context

`plan` lists the links to leave out of a step with more than ten models, each with its `file:line`.
`edgeFor` in `packages/app-parity/lib/plan.ts` looks up the line of a link only in the file that
`modelsOf` (`packages/app-parity/lib/readiness.ts`) gives the model:

```ruby
# app/models/book.rb
class Book < ApplicationRecord; end

# app/models/book/shelving.rb
class Book
  belongs_to :shelf
end
```

The `belongs_to` is in the second file, so no row is found for it in the first. The link is then listed
as `Book belongs_to :shelf (app/models/book.rb)`: with no line, and with the wrong file. This comes from
reading the code in the review of trails#12080; it was not run.

## Acceptance criteria

- [ ] A link declared where a model is reopened is listed with the file and line of its declaration.
- [ ] A model that declares its links in its own file is listed as today.
- [ ] A test covers a step of more than ten models tied by a link of a reopened model.
