---
title: "Port Writebook's DemoContent and front_matter_parser"
status: draft
updated: 2026-11-29
rfc: "0142-trailties-surfaced-deviations"
cluster: null
packages: ["trailties"]
deps: []
deps-rfc: []
est-loc: 500
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

`pnpm parity:app writebook` (trails#10907) reports `DemoContent` as unported (0/8 methods) and `test/models/first_run_test.rb:37` "creates a demo book" as skipped.

- Rails: `vendor/writebook/v1.2.9/app/models/demo_content.rb:1-88` (`create_manual`, and the private class methods `create_book`, `load_markdown_pages`, `load_markdown_page`, `load_section`, `attach_images`, `localize_ref_links`, `with_attachment`).
- Called from `vendor/writebook/v1.2.9/app/models/first_run.rb:15` (`DemoContent.create_manual(user)`). The trails `examples/electron-writebook/app/models/first-run.ts` `createBang` omits that call.
- Depends on the `front_matter_parser` gem (1.0.1, `vendor/writebook/v1.2.9/Gemfile.lock:148`), which trails has not ported, and on the assets `app/assets/markdown/demo/*.md` (14 files) and `app/assets/images/demo/*` (25 files, 8.5 MB).

## Acceptance criteria

- `front_matter_parser` is vendored and ported (its `Parser.parse_file`, the YAML front-matter syntax, and `#[]` / `#content`).
- `examples/electron-writebook/app/models/demo-content.ts` ports `DemoContent` method for method at its Rails names, as static methods.
- `FirstRun.createBang` calls `DemoContent.createManual(user)` at Rails' position.
- The demo markdown and images are copied into the example.
- "creates a demo book" in `test/models/first-run.test.ts` runs and passes.
- `pnpm parity:app writebook` reports `app/models/demo_content.rb` at 8/8.
