---
title: "Playground smoke: an extensionless app import reloads after a watched-file edit"
status: in-progress
updated: 2026-12-04
rfc: "0270-browser-app-images"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 30
priority: null
pr: trails#11097
claim: "2026-12-04T16:17:15Z"
assignee: "playground-loads-action-cable-and-turbo"
blocked-by: null
closed-reason: null
---

## Context

trails#11078 made `transpile` (`packages/browser-runtime/lib/modules.ts`) resolve each relative specifier through `moduleFile` (`packages/browser-runtime/lib/vfs.ts`) before calling `generationOf`. It was covered only by `packages/website/playground/test/module-file.test.ts`, which checks the rewritten specifier string. Nothing edits a watched file that is imported extensionlessly and then observes the reloaded module in the running app. The story's acceptance criterion was met by justification, not by a test that does this.

## Acceptance criteria

- `packages/website/playground/scripts/smoke.mjs` gains a step:
  - write a file under `app/` that another app file imports extensionlessly (`./helper`);
  - edit the imported file;
  - assert that the preview shows the edited value after the next request.
- The step passes on chromium, firefox and webkit.
