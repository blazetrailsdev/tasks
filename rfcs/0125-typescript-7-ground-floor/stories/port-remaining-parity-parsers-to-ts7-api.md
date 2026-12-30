---
title: "Move the remaining parse-only parity tools off TypeScript 5.9.3"
status: draft
updated: 2026-12-30
rfc: "0125-typescript-7-ground-floor"
cluster: build-infra
packages: ["parity"]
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

Nine parse-only files over 300 lines still import `typescript-5`:

- in `packages/parity/lib/`: `import-cycles.ts` (728 lines), `package-summary.ts` (794), `unknown-count.ts` (449), `test-compare/package-ratchet.ts` (448)
- in `packages/parity/lib/api-compare/`: `build.ts` (1,094), `build-freshness.ts` (548), `lint-dead-ports.ts` (761), `report-key-reads.ts` (618)
- `packages/app-parity/lib/test-compare/extract-ts-core.ts` (1,847)

`port-parity-parsers-to-ts7-api` moved the smaller ones. Two things it found matter here (RFC 0125, § "Speed of the parse-only parity tools"):

- A tool that only scans tokens gets slower. `scripts/project-references.test.ts` uses `preProcessFile` and stayed on TypeScript 5: parsing its 13,566 files takes 28s on 7.x, against about 5s to scan them on 5.9.3.
- `API.transpileModule` crashes on a `.d.ts` file in 7.1.1-rc. `import-cycles.ts` calls `transpileModule`, so check what it passes. `inert.ts` reads parse errors from a one-file program instead.

`build-freshness.ts` parses no source. It only reads `tsconfig.json` files, which `API.parseConfigFile` does. For 272 configs that took 1.1s against 1.8s.

Check which of the nine exchange nodes before splitting the work: `package-summary.ts` imports `lint-dead-ports.ts`, and `package-ratchet.ts` imports `extract-ts-core.ts`.

## Acceptance criteria

- [ ] Each file imports nothing from `typescript-5`, or RFC 0125 records why it stays.
- [ ] The output of each ported tool is byte-identical before and after on `main`.
- [ ] The PR body has the median of three runs for each, before and after. A file more than 300ms slower stays on `typescript-5`, with its number in RFC 0125.
