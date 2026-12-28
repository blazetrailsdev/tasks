---
title: "Write docs/editor-setup.md and correct the two READMEs on editor support"
status: draft
updated: 2026-06-17
rfc: "0035-tsserver-editor-plugin"
packages: ["activerecord"]
cluster: null
deps:
  - lsp-perf-incremental
deps-rfc: []
est-loc: 20
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
---

## Context

The model plugin ships and `packages/activerecord-cli/lib/tsconfig-merge.ts` adds it to a generated app's `tsconfig.json`. The tsserver smoke test this story asked for exists: `packages/trails-tsc/test/tsserver.test.ts:90` runs both plugins with no editor. Only the documentation is left, and two READMEs now say something false (checked at trails `dfe898c189`):

- `README.md:697`: "Editor support for model virtualization is not built yet."
- `packages/activerecord/README.md:258`: "Editor support (a tsserver plugin for model virtualization) is not built yet."

## Acceptance criteria

- `docs/editor-setup.md` covers VS Code, Zed, WebStorm and Neovim, and names the TypeScript version the plugin needs. TypeScript 7 does not host language-service plugins.
- Both README sentences describe the plugin as it is and link to that page.
