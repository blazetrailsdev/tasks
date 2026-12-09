---
title: "Scaffold form keeps its field types on re-render after a failed submit"
status: claimed
updated: 2026-12-09
rfc: "0270-browser-app-images"
cluster: null
packages: [website, actionview]
deps: []
deps-rfc: []
est-loc: 60
priority: null
pr: null
claim: "2026-12-09T14:41:28Z"
assignee: "playground-cable-upgrade-runs-outside-a-turn"
blocked-by: null
closed-reason: null
---

## Context

`scaffold-form-number-and-checkbox-inputs` (trails#11255) was reported as "difficulty renders as a text input on the first `/trails/new` render, and as a number spinner after a failed submit". The generated `_form.html.tse` already uses Rails' `field_type` (`vendor/rails/v8.0.5.2/railties/lib/rails/generators/generated_attribute.rb:122-136`). trails#11255 made `Tags::TextField.field_type` read `rbModName` (`text_field.rb:21-23`) and added a smoke check that `/notes/new` renders `type="number"` and `type="checkbox"` on first render. The re-render half was never reproduced, and `packages/browser-runtime/vite.ts` already sets `keepNames: true`.

## Acceptance criteria

- [ ] Reproduce the first-render vs re-render difference in the playground (scaffold an integer attribute plus a presence validation; render `/new`, then submit it blank), or close FALSIFIED if it does not reproduce.
- [ ] The smoke asserts the same `type=` attribute on the first render and on the re-render after a failed submit.
