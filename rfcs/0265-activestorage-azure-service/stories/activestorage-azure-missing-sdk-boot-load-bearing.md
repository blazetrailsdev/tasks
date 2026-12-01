---
title: "Make the missing-SDK boot check load-bearing for AzureStorage"
status: in-progress
updated: 2026-12-01
rfc: "0265-activestorage-azure-service"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 20
priority: null
pr: trails#10980
claim: "2026-12-01T19:28:01Z"
assignee: "activestorage-azure-missing-sdk-boot-load-bearing"
blocked-by: null
closed-reason: null
---

## Context

trails#10969 added an `azure` case to `packages/activestorage/test/support/missing-cloud-sdk/boot.ts` and `"AzureStorage"` to `services` in `packages/activestorage/lib/service/configurator.ts:15`. Today the case passes only because `lib/service/azure-storage-service.ts` does not exist: `Configurator.load` treats the missing file as `ERR_MODULE_NOT_FOUND`, the same path a missing SDK takes. The check cannot yet detect `@azure/storage-blob` being imported outside the service module.

RFC 0265 decision 3: the SDK is loaded by a top-level import in `azure-storage-service.ts`, and a missing SDK raises `Missing service adapter for "AzureStorage"`.

## Acceptance criteria

- Once `azure-storage-service.ts` lands, the CI step "Boot with the cloud SDKs uninstalled" (which removes `@azure/storage-blob`) still passes the `azure` case, with the service file present.
- Importing `@blazetrails/activestorage` without the SDK installed does not load `@azure/storage-blob` from anywhere except `azure-storage-service.ts`.
