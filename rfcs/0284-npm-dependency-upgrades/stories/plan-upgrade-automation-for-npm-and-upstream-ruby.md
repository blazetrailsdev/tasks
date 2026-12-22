---
title: "Plan upgrade automation for npm dependencies and upstream Ruby sources"
status: in-progress
updated: 2026-12-22
rfc: "0284-npm-dependency-upgrades"
cluster: automation
packages: ["scripts"]
deps: []
deps-rfc: []
est-loc: 150
priority: null
pr: trails#11695
claim: "2026-12-21T23:04:34Z"
assignee: "chat-bench-daily-and-release-workflows"
blocked-by: null
closed-reason: null
---

## Context

Neither side of the port has anything that notices an available upgrade.

- npm: `.github/dependabot.yml` has an npm entry limited to security updates
  (`open-pull-requests-limit: 0`, `applies-to: security-updates`) and a weekly
  github-actions entry. The 2026-12-08 sweep (trails#11286) was a manual
  `pnpm outdated -r` and found 67 outdated direct dependencies, two of them
  already breaking a published package through a too-wide range (parse5 8.1 in
  nokogiri, websocket-driver 0.8 in actioncable).
- Upstream Ruby: `vendor/sources.ts` pins about 160 sources to exact refs, and
  `vendor/README.md` § "Upgrading a source" is a manual procedure built on
  `pnpm vendor:fetch`, `pnpm parity:bump:dry-run` and `pnpm parity:bump:stories`.
  No job lists which sources have a newer tag.

The RFC's "Automation" section lists the six questions the plan answers
(detection, triage, what a bot may not do, where output goes, coupled pins,
cost). This story is the plan, not the implementation.

## Acceptance criteria

- [ ] The RFC's "Automation" section holds a decided design for npm: the tool
      (dependabot version updates, Renovate, or a scheduled `pnpm outdated`
      job), its cadence and grouping, which bumps open a PR unattended, and how
      a failing bump becomes a story carrying its failing output.
- [ ] The same for upstream Ruby: what lists sources with a newer tag than
      `vendor/sources.ts` pins, how `pnpm parity:bump:dry-run` is run for each
      and its report published, and which reports are small enough to flip
      without a hand-authored burn-down RFC.
- [ ] The coupled pins are handled explicitly: `@rails/*` with the Rails ref,
      `@37signals/lexxy` and lexxy's `trix` with `vendor/lexxy`, the
      `typescript` aliases with their RFC.
- [ ] Generator templates are a place a bump must reach: the ranges
      `packages/trailties/lib/generators/trails/app/templates/package.json.tt`
      and `packages/activerecord-cli/lib/init.ts` write are held to the
      workspace manifests by `app-generator.trails.test.ts` and `init.test.ts`,
      so an npm bump that moves a manifest also moves the template.
- [ ] The limits are written down as rules the automation enforces: no published
      range wider than what CI installs, no ratchet reseed, no hand-added
      bump-ledger row, no re-pin of an unread body.
- [ ] Each open choice that is the operator's is put to the operator and the
      answer recorded with its date.
- [ ] One story per piece of the plan is filed in this RFC with its context and
      acceptance criteria, sized to one PR each.

## Definition of done

A workflow file or bot config merged without the plan in the RFC does not close
this story; neither does a plan with no stories filed from it.
