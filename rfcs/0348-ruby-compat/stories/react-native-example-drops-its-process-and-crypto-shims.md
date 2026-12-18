---
title: "react-native-example-drops-its-process-and-crypto-shims"
status: closed
updated: 2026-12-18
rfc: "0348-ruby-compat"
cluster: null
packages: ["ruby-compat"]
deps: []
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: null
assignee: null
blocked-by: null
closed-reason: "triage 2026-12-18: example cleanup"
---

## Context

ruby-compat now needs less from a React Native host: `getProcessAdapter()` falls back to a
single-process adapter with console-backed stdio, and `registerCryptoAdapter` accepts a partial
adapter such as `{ randomBytes }` (`packages/ruby-compat/README.md`, "Hosts other than Node"). The
example still carries its workarounds:

- `examples/react-native-notes/lib/host.ts` builds and registers `reactNativeProcess`.
- `examples/react-native-notes/lib/polyfills.ts` installs `globalThis.crypto.getRandomValues` from
  `expo-crypto`. Register `{ randomBytes: getRandomBytes }` there instead; importing `expo-crypto`
  from `host.ts` breaks the headless run.
- README rows 3 (`node:module` resolver shim), 7 and 9 describe those gaps.

A local run with both removed printed all six expected headless lines. The bundle itself is broken
on `main`; see `react-native-example-bundle-breaks-on-computed-imports`.

## Acceptance criteria

- The example registers no process adapter and patches no `globalThis.crypto`.
- The README rows for the converged gaps are removed or updated.
- The headless run still prints its expected lines.
