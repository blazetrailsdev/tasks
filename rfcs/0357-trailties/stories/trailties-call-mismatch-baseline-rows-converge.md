---
title: "trailties: converge the six unowned call-mismatch baseline rows"
status: draft
updated: 2026-12-24
rfc: "0357-trailties"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 120
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

trails#11799 holds trailties at 100% on `parity:api` and `parity:test`. Seven call-mismatch rows remain in `packages/trailties/parity/call-mismatches-exclude/`, each with a seeded "pending review" reason. `config-for-parse-baseline-row-becomes-a-receipt` owns the `config_for` row. No open story owns the other six (Rails paths under `vendor/rails/v8.1.4.1/railties/lib/rails/`):

| Row                                                                   | Rails                                                                                                                                 | trails                                                                                          |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `find_root` / `find_root_with_flag` args                              | `application.rb:86-88`: `find_root_with_flag "config.ru", from, Dir.pwd`                                                              | `lib/application.ts:133`: passes `"config.ts"`                                                  |
| `to_html` / `join` args                                               | `info.rb:48`: `.join`                                                                                                                 | `lib/info.ts:71`: `.join("")`                                                                   |
| `find_in` / `call`                                                    | `source_annotation_extractor.rb:186`: `extension.last.call(tag)`                                                                      | `lib/source-annotation-extractor.ts:219`: `extension[1](this.tag)`                              |
| `find_in` / `order:constructor,isDirectory`                           | `source_annotation_extractor.rb:172-194`: `results = {}`, then `File.directory?`                                                      | `lib/source-annotation-extractor.ts:207-213`: `new Map()` before the loop                       |
| `initialize` / `new`                                                  | `engine/configuration.rb:41-53`: sets `@middleware = MiddlewareStackProxy.new` and six more ivars                                     | `lib/engine/configuration.ts:25-29`: sets only `_root` and `_generators`                        |
| `copy_view_files` / `order:controllerFilePath,filenameWithExtensions` | `generators/erb/scaffold/scaffold_generator.rb:17-26`: calls `controller_file_path` inside the loop, after `filename_with_extensions` | `lib/generators/tse/scaffold/scaffold-generator.ts:79-92`: hoists it to a `viewDirectory` local |

## Converged shape

- `Engine::Configuration`'s constructor assigns the ivars Rails assigns, in Rails' order.
- `copyViewFiles` reads `controllerFilePath()` at Rails' two call sites, after `filenameWithExtensions`, with no `viewDirectory` local.
- `findIn` is compared line by line with Rails: `results.update`, `next unless pattern`, and the extension block call.
- A row that is only a comparer blind spot (`.join("")` for `.join`, a direct call for `Proc#call`, `new Map()` for `{}`) is credited in the comparer, so it does not need a row.

## Acceptance criteria

- [ ] The six rows are deleted by converging the body or crediting the native form; none gets a better-worded reason.
- [ ] The `call-mismatches-unreviewed` marks for these files are tightened.
- [ ] `pnpm parity:api:calls` and `pnpm parity:api:calls:args` pass with no new row.
