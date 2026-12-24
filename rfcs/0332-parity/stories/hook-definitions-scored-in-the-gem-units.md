---
title: "hook-definitions-scored-in-the-gem-units"
status: draft
updated: 2026-12-24
rfc: "0332-parity"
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

The gem ports' half of `hook-definitions-scored-in-the-rails-units`: the units whose `method_missing` / module-hook definitions (`HOOK_DEFINITION_NAMES`, `packages/parity/lib/ruby-conventions.ts`) do not all match a trails member, and are exempt from the `hookDefinition` gate until they do. Measured with every unit enrolled:

- rack-session `abstract/id.rb` `inherited`; dalli `options.rb` `extended`; warden `test/helpers.rb` and `test/mock.rb` `included`.
- thor `base.rb` `included` and `inherited`; nokogiri `decorators/slop.rb` `method_missing` and `respond_to_missing?`; rails-html-sanitizer `sanitizer.rb` `included`.
- tzinfo `append_features` in the `country_index_definition.rb`, `timezone_definition.rb` and `timezone_index_definition.rb` of `format1/` and `format2/`.
- jwt `jwa/signing_algorithm.rb` `included` and `jwk/key_base.rb` `inherited`; pagy `classes/keyset/adapters/active_record.rb` `included`; devise `test/integration_helpers.rb` `included`.
- hashie `extensions/key_conflict_warning.rb` and `mash.rb` `inherited`; omniauth-oauth2 `strategies/oauth2.rb` `inherited`; paper-trail `frameworks/rails/controller.rb` and `has_paper_trail.rb` `included`.

Some are ported on a shape the extractor does not record, such as `Object.defineProperty(Mod, "extended", ...)` or an assignment `Mod[included] = ...` after the declaration; `[included](base) {}` in the module's object literal is recorded.

## Acceptance criteria

- [ ] Each definition above is scored against its trails port, or is a scoped skip with a `PERMANENT:` reason citing a ratified section.
- [ ] `hookDefinition` is removed from the `exempt` of these packages' `parity.config.ts` and from the pinned set in `packages/parity/test/config.test.ts`.
- [ ] No `parity:api` figure of these units drops.
