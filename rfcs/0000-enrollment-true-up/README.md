---
rfc: "0000-enrollment-true-up"
title: "Enrollment true-up: every package in every parity enrollment list"
status: active
created: 2026-12-06
updated: 2026-12-06
owner: "@deanmarano"
packages:
  - "actionmailer"
  - "actionpack"
  - "actiontext"
  - "actionview"
  - "activejob"
  - "activestorage"
  - "addressable"
  - "chunky-png"
  - "fugit"
  - "html-sanitizer"
  - "jbuilder"
  - "jwt"
  - "libxml-ruby"
  - "mail"
  - "net-smtp"
  - "nokogiri"
  - "parity"
  - "rack-cache"
  - "rack-proxy"
  - "rake"
  - "rqrcode-core"
  - "ruby-compat"
  - "solid-cable"
  - "solid-cache"
  - "solid-queue"
  - "sqlite3"
  - "thor"
  - "trailties"
  - "turbo"
  - "tzinfo"
  - "vite-assets"
  - "web-push"
clusters:
  - naming-shape
  - protocol
  - call-args-naming
---

<!-- Unnumbered until merge: copy this dir to `rfcs/0000-your-slug`, keep `rfc:`
     as 0000-your-slug and the H1 below number-free. `scripts/finalize-rfc.mjs`
     swaps 0000 for the assigned number at merge. -->

# RFC — Enrollment true-up: every package in every parity enrollment list

## Summary

`parity.config.ts` has five `enrollment` lists, one per gate arm that a package opts into. Only `rubyCompatCalls` covers every package. This RFC converges the remaining debt and enrolls every `packages` entry in `protocolDefinition`, `protocolCall`, `namingShape` and `callArgsNaming`, so that no package is exempt from a gate any longer.

## Motivation

The `enrollment-all` audit (trailmap `/audits/enrollment-all-20261206T035221Z.md`) enrolled all 75 packages at trails `9265476771` and ran every gate. The debt is small:

| Enrollment           | Enrolled | With all enrolled                                              |
| -------------------- | -------: | -------------------------------------------------------------- |
| `rubyCompatCalls`    |      all | green                                                          |
| `namingShape`        |        9 | green (differential gate; existing debt held, not reported)    |
| `protocolDefinition` |       23 | 32 missing members in 7 packages (6 of them racc out-of-scope) |
| `protocolCall`       |       23 | 3 call mismatches, 6 stale `@missingRailsCall` tags            |
| `callArgsNaming`     |       26 | 332 naming rows in 30 packages                                 |

## Design

Enrollment lists are only-grow. Each story converges its rows and adds its packages to the lists in the same PR, so the gates stay green. `protocolDefinition` and `protocolCall` always move together. A naming row closes by renaming the TS identifier to the Rails one; `@missingRailsName … PERMANENT` is only for a row no rename can close.

## Non-goals

- **Converging naming-shape debt here:** enrolling holds it; the convergence is filed per package in each `<package>-surfaced-deviations` bucket by `enroll-naming-shape-all-packages`.
- **Porting racc's grammar compiler:** permanently out of scope per CLAUDE.md; its rows become unported-files rows.

## Alternatives considered

- **One RFC per gate:** rejected; the debt is small enough for one burndown.

## Rollout

1. `enroll-naming-shape-all-packages`, `enroll-protocol-free-packages`
2. Protocol: `racc-grammar-compiler-unported-files-rows`, `protocol-fugit-mail-call-rows`, `protocol-nokogiri-dup-inspect-pretty-print`, `protocol-addressable-jwt`, `protocol-libxml-chunky-png-tzinfo`
3. Call-args naming: `call-args-naming-actionview-helpers-tags`, `call-args-naming-actionview-helpers`, `call-args-naming-actionview-lookup-renderer-template`, `call-args-naming-trailties-generators-commands`, `call-args-naming-trailties-rest`, `call-args-naming-thor-rake`, `call-args-naming-mailer-and-job-stack`, `call-args-naming-long-tail-a`, `call-args-naming-long-tail-b`, `call-args-naming-long-tail-c`

## Verification

Every enrollment list in `parity.config.ts` names every `packages` entry, and `pnpm parity:api:calls`, `parity:api:calls:args` and `parity:api:naming-shape` are green.

## Open questions

None.
