---
title: "trailties: seat every hosted framework railtie on its namespace"
status: draft
updated: 2026-12-09
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 40
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

Each framework railtie is a constant of its gem's module: `ActionController::Railtie`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/railtie.rb:13`), `ActionView::Railtie`
(`actionview/lib/action_view/railtie.rb:8`), `ActiveModel::Railtie`
(`activemodel/lib/active_model/railtie.rb:7`), `GlobalID::Railtie`
(`vendor/globalid/v1.3.0/lib/global_id/railtie.rb:12`) and `Rails::TestUnitRailtie`'s siblings.

In `packages/trailties/lib/trailties/`, `action-mailer.ts`, `active-job.ts`, `active-record.ts` and, since
trails#11284, `action-dispatch.ts`, `active-support.ts` and `i18n.ts` seat theirs (`ActionDispatch.Railtie = Trailtie`).
`action-controller.ts`, `action-view.ts`, `active-model.ts` and `global-id.ts` do not, so
`constGet(Object, "ActionView::Railtie")` raises `NameError` although `rbModName` answers that path.
`parity:class-paths --check` only walks entry-graph rows, so it does not see the gap.

## Acceptance criteria

- [ ] Each of the four files seats its class on its namespace (`ActionView.Railtie = Trailtie`), with the
      namespace type declaring `Railtie`.
- [ ] `constGet(Object, "<Gem>::Railtie")` answers the class for all ten hosted railties after importing its file.
