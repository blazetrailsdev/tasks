---
title: "The ts-plugin virtualizes AR models as well as .tse views"
status: done
updated: 2026-12-01
rfc: "0264-trails-typecheck-through-bin-trails"
cluster: editor
packages: [activerecord-cli, trails-tsc]
deps: [activerecord-cli-drops-trails-tsc-runtime-dep, extract-tsc-core-package]
deps-rfc: []
est-loc: 350
priority: null
pr: trails#10960
claim: "2026-12-01T13:39:05Z"
assignee: "composed-ts-plugin-models-and-views"
blocked-by: null
---

## Context

`packages/trails-tsc/lib/lsp-plugin.ts` dispatches only on `.tse`, so the
editor shows no schema attributes on models. This supersedes or absorbs RFC
0035 `lsp-plugin-ar-dispatch`. TS7 cannot host LS plugins, so the models
half runs the walker on TS5. One option is the playground's shims
(`packages/website/playground/src/host/model-types/{ast,sync}.ts`, from
trails#10952); the other is the parsed-`extends` registry.

## Acceptance criteria

- [ ] `@blazetrails/activerecord-cli/ts-plugin` exists and virtualizes model
      files.
- [ ] `@blazetrails/trails-tsc/ts-plugin` composes it when it is installed.
      A standalone-AR project uses it directly.
- [ ] In a TS5 tsserver, a test shows a schema attribute's type on a
      generated app's model.
- [ ] RFC 0035 `lsp-plugin-ar-dispatch` is closed against this story.

## Definition of done

A plugin that virtualizes models only when a TS7 binary is available does
not close this story. The editor host is TS5 tsserver.

## Notes

The CLI walker (`transitive-extends-walker.ts`) asks the TS7 checker which
classes descend from `Base`. In tsserver, use the language service's own
program, or the playground's parsed-`extends` registry. Measure keystroke
latency on electron-writebook (26 models) before choosing between them.
