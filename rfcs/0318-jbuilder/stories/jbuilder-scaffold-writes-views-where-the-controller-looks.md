---
title: "jbuilder-scaffold-writes-views-where-the-controller-looks"
status: draft
updated: 2027-01-01
rfc: "0318-jbuilder"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: null
---

## Context

The jbuilder scaffold of a two-word model writes its views to a directory no controller reads. `bin/trails g scaffold product_line title:string` writes `app/views/product_lines/index.json.jbuilder`, `show.json.jbuilder` and `_product_line.json.jbuilder`, because `JbuilderGenerator#createRootFolder`, `copyViewFiles` and `partialPathName` (`packages/jbuilder/lib/generators/trails/jbuilder-generator.ts`) use `controllerFilePath()` as it is. `ProductLinesController` renders from `product-lines/`: `localPrefixes` dasherizes the controller path (`packages/actionview/CLAUDE.md` and `packages/actionpack/CLAUDE.md`, the directory rule). The TSE scaffold already writes there (`packages/trailties/lib/generators/tse/scaffold/scaffold-generator.ts:75-80`, `dasherize(this.controllerFilePath())`).

Rails writes both to `controller_file_path` (`jbuilder/lib/generators/rails/jbuilder_generator.rb`, `create_root_folder` and `copy_view_files`), which is the directory its controllers read.

Found while reviewing trails#12176, which names the partial's local in camelCase and leaves the directory alone.

## Acceptance criteria

- [ ] `JbuilderGenerator` writes the views of `product_line` to `app/views/product-lines/`, and `index` and `show` name the partial there. The views of `post` and `admin/post` do not move.
- [ ] `packages/jbuilder/test/jbuilder-generator.trails.test.ts` expects `product-lines/`, and fails without the fix.
- [ ] A generated app answers `GET /product_lines.json` and `GET /product_lines/1.json` with the generated views.
