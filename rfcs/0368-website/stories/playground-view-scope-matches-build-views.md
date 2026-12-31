---
title: "Playground view type-check uses build-views' per-view scope"
status: draft
updated: 2026-11-29
rfc: "0368-website"
cluster: null
packages: ["website"]
deps: []
deps-rfc: []
est-loc: 250
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#10906 typed the playground's in-browser view check
(`packages/website/playground/src/host/type-check.ts`, `viewScope`) against
`ActionView::Base`, the app's `app/helpers/*-helper.ts` modules, and
`Omit<InstanceType<Controller>, keyof ActionController.Base>` for the
controller picked from the view's **directory** (falling back to
`ApplicationController`), with `resolved: false`.

`trails-tsc build-views` (`packages/trails-tsc/lib/build-views.ts`,
`templateScope` ~L1110 and the renderer merge ~L690-724) is more precise:

- it merges the members of every controller that actually **renders** a view
  (a partial rendered from `posts/show` sees `PostsController`'s assigns, as
  `AbstractController::Rendering#view_assigns` gives it at run time), marking
  a member `| undefined` where not every renderer sets it;
- it types route helpers from `routes().namedRoutes.helperNames()`;
- it types a partial's object local from the model its name matches, and
  render-call locals from the `render` sites;
- it sets `resolved: true` where every name is known, so an unknown name is an
  error rather than `any`.

The playground runs none of that: build-views boots the app in Node and builds
a full program. In the playground, route helpers, partial locals and
cross-controller assigns fall back to `any` or to the directory controller.

## Acceptance criteria

- The playground's view scope matches what build-views would emit for the same
  app, either by running the build-views scope analysis in the browser runtime
  (which already boots the app and has its routes) or by having the runtime
  hand the host the per-view scopes.
- `templates/blog` views type-check with `resolved: true` where build-views
  resolves them, and still with 0 problems.
- `playground:smoke` keeps asserting the template's views have no type problems.
- The unedited bookshelf shows no problems. `app/views/reviews/_review.html.tse` line 2 reads
  `review.reader.name`, which the checker marks on `AssociationNotLoaded`. The likely cause,
  not traced, is that it types `review` as `ReviewsController`'s own
  `declare review: Review`, not as an element of its `Preloaded<Review, "reader">[]`.
- `viewScope` names a controller, mailer or helper constant by the app's inflections, as
  `build-views.ts` `constantName` does. Its local `camelize` is a regex, so with
  `inflect.acronym("API")` it looks for `ApiUsersController` in `api-users-controller.ts`.
