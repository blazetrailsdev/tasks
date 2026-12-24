# Where each open story goes

This file goes with the RFC in this directory. It covers the 258 stories that were open on 2026-12-24 in RFCs 0025, 0097, 0127, 0156, 0280 and 0285, and 6 stories of the 0332 backlog: 5 that the RFC takes up and one that has shipped. All of it was carried out on 2026-12-24: every story below has been moved or closed.

Two rules decided each row. A story is closed only where its premise was checked on `main` (trails 2198674e0d) and found gone, or because the engine it belongs to was dropped. A story that could not be shown to be done goes to a backlog RFC, which never feeds the ready queue, so nothing is lost and nothing is spawned by mistake.

| result                             | stories |
| ---------------------------------- | ------: |
| taken up by this RFC               |      29 |
| to the parity backlog, 0332        |     122 |
| to another package's backlog       |      21 |
| closed with the engine             |      27 |
| closed because the premise is gone |      24 |
| closed before tasks#468 merged     |      41 |

## Taken up by this RFC

| story                                                        | from |
| ------------------------------------------------------------ | ---- |
| `add-error-message-parity-signal`                            | 0127 |
| `add-visibility-parity-gate`                                 | 0127 |
| `arm-throw-gate-reports-ok-on-stale-call-skeletons`          | 0127 |
| `body-pins-gate-flaps-on-activemodel-api-initialize`         | 0332 |
| `call-gate-misses-dropped-predicate-guard`                   | 0332 |
| `class-paths-local-regen-drops-new-modules`                  | 0127 |
| `class-paths-write-mode-disagrees-with-check`                | 0127 |
| `convergeable-receipt-story-ids-are-never-resolved`          | 0127 |
| `detect-dead-rails-name-duplicate-shims`                     | 0127 |
| `detect-dual-spelling-dead-overrides`                        | 0127 |
| `detect-ported-adapter-overrides-never-wired-to-the-class`   | 0127 |
| `extra-surface-gate-omits-the-stale-tag-check`               | 0127 |
| `extra-surface-package-filter-flags-private-receipts-stale`  | 0332 |
| `mark-registers-accept-an-upward-hand-edit`                  | 0127 |
| `namespace-member-bodies-invisible-to-call-gates`            | 0127 |
| `package-summary-schema-pin-and-coverage-states`             | 0285 |
| `parity-changed-checks-the-rails-private-artifact`           | 0332 |
| `parity-explain-absorbs-rails-find`                          | 0285 |
| `parity-gate-package-lists-read-package-config`              | 0280 |
| `parity-stats-api-misplaced-new-format`                      | 0285 |
| `parity-stats-v1-artifact-with-coverage`                     | 0285 |
| `promote-arity-mismatches-to-ratchet`                        | 0127 |
| `rails-api-manifest-has-no-staleness-guard`                  | 0127 |
| `receipt-gates-require-permanent-bare-or-convergeable-story` | 0127 |
| `scoped-parity-api-leaves-partial-privates-manifest`         | 0025 |
| `stats-sync-reads-parity-stats-artifact`                     | 0285 |
| `sync-stats-compare-parse-hygiene`                           | 0025 |
| `test-compare-check-misses-enforced-package-collapse`        | 0127 |
| `trails-sync-stats-copy-is-dormant`                          | 0332 |

## Closed: the premise is gone

| story                                                              | from | what was found on `main`                                                                                                                                                                                                                |
| ------------------------------------------------------------------ | ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `assertion-mark-reseed-rewrites-unrelated-packages`                | 0127 | the mark file no longer exists; the gate compares with the artifact of the merge base (`test-compare/lint-assertion-mismatches.ts`)                                                                                                     |
| `ci-comparison-gate-misses-scripts-parity-inputs`                  | 0025 | the files moved to `parity/`, which `scripts/ci/plan.mjs:84` matches                                                                                                                                                                    |
| `drop-stale-deadlock-unported-file-exclusions`                     | 0127 | no register names a deadlock or `transaction_nested` test any more                                                                                                                                                                      |
| `drop-stale-defineschema-rfc-0059-note-from-claude-md`             | 0127 | the note is gone from `CLAUDE.md`                                                                                                                                                                                                       |
| `fix-dangling-claude-md-citation-in-virtual-source-files-plan`     | 0127 | the document is no longer in trails                                                                                                                                                                                                     |
| `fix-stale-unported-files-path-references`                         | 0097 | nothing on `main` names either old path any more                                                                                                                                                                                        |
| `parity-changed-actionview-scope-false-reds`                       | 0127 | a scoped run of actionview passes every gate on `main` at 2198674e0d, where this story reports it red                                                                                                                                   |
| `parity-changed-scoped-run-disagrees-with-ci-and-unscoped-gates`   | 0127 | a scoped run of activerecord passes every gate on `main` at 2198674e0d, where this story reports it red                                                                                                                                 |
| `parity-changed-scoped-run-drops-cross-package-block-tail-padding` | 0127 | a scoped run of actionmailer, and of mail, passes every gate on `main` at 2198674e0d, where this story reports it red                                                                                                                   |
| `park-body-pins-gate-until-pin-floor`                              | 0025 | the gate is no longer empty: 41 packages have pins                                                                                                                                                                                      |
| `prune-stale-lint-ratchet-allowlists`                              | 0127 | both allowlists are gone; trails#9135 made them per-file counts compared with `origin/main`                                                                                                                                             |
| `rails-file-structure-manifest-package-dirs-drift`                 | 0127 | the map is derived from the parity config (`api-compare/config.ts:269`), and the hand-kept copy is gone                                                                                                                                 |
| `rehome-the-five-tooling-stories-left-in-0023`                     | 0127 | three of the five are done and the other two are listed here                                                                                                                                                                            |
| `scoped-call-args-disagrees-with-unscoped-on-actiontext-render`    | 0127 | a scoped run of actiontext passes every gate on `main` at 2198674e0d, where this story reports it red                                                                                                                                   |
| `scoped-call-args-disagrees-with-unscoped-on-mail-logger-delivery` | 0127 | a scoped run of mail passes every gate on `main` at 2198674e0d, where this story reports it red                                                                                                                                         |
| `scoped-comparison-enrolls-actionpack`                             | 0332 | `parity changed` runs an actionpack file under its four units (`packages/parity/lib/changed.ts:96`), with a test (`packages/parity/test/changed.test.ts:71-75`); `parity-scoped-verdicts-equal-full-verdicts` checks that each is green |
| `shard-arity-exclude`                                              | 0097 | `arity-exclude.json` no longer exists                                                                                                                                                                                                   |
| `shard-assertion-mismatch-mark-per-test-file`                      | 0097 | the mark file no longer exists; the gate compares with the artifact of the merge base (`test-compare/lint-assertion-mismatches.ts`)                                                                                                     |
| `shard-body-pins-and-inheritance-exclude`                          | 0097 | body pins are one file per package (`packages/<pkg>/parity/body-pins.json`, 41 files), and `inheritance-exclude` no longer exists                                                                                                       |
| `tighten-assertion-mark-actionpack-and-rack-slack`                 | 0127 | the mark file no longer exists; the gate compares with the artifact of the merge base (`test-compare/lint-assertion-mismatches.ts`)                                                                                                     |
| `tighten-stale-trailties-arm-throw-mark`                           | 0025 | the mark is 0                                                                                                                                                                                                                           |
| `vendor-i18n-gem-for-fidelity-verification`                        | 0025 | i18n is vendored (`vendor/sources.ts:1051`)                                                                                                                                                                                             |
| `website-eslint-ignore-generated-svelte-kit`                       | 0025 | `eslint.config.mjs:157` ignores it                                                                                                                                                                                                      |
| `wire-extra-surface-into-ci`                                       | 0025 | CI runs both halves in `api-compare/post-compare-gates.ts`                                                                                                                                                                              |

## Closed: part of the second engine

All are from 0285. The reason is the same for each: the operator dropped the second parity engine on 2026-12-24; the gates stay where they are, improved in place.

- `parity-baseline-measured-on-the-rig`
- `parity-check-changed-scopes-in-process`
- `parity-check-cli-beside-the-old-bin`
- `parity-cutover-ci-runs-the-new-runner`
- `parity-cutover-scoreboard-criteria-and-signoff`
- `parity-engine-call-args-gate`
- `parity-engine-calls-gate`
- `parity-engine-compare-gate`
- `parity-engine-drift-moves-and-skip-stories`
- `parity-engine-extra-surface-gate`
- `parity-engine-generated-manifests-and-writers`
- `parity-engine-mark-gates-arms-parents-exports-returns`
- `parity-engine-mark-gates-params-blocks-predicates`
- `parity-engine-merge-base-count-gates`
- `parity-engine-own-program-gates`
- `parity-engine-pins-ledger-and-class-paths`
- `parity-engine-report-commands`
- `parity-engine-tag-and-receipt-gates`
- `parity-engine-test-compare-gates`
- `parity-equivalence-advisory-ci-job-and-scoreboard`
- `parity-equivalence-harness-remaining-old-gate-adapters`
- `parity-fact-index-records-accessors-and-tag-receipts`
- `parity-fact-index-shard-store-measured`
- `parity-fact-index-ts-facts-from-one-program`
- `parity-gate-definition-and-ratchet-kinds`
- `parity-remove-old-paths-and-collapse-cli`
- `parity-warm-index-watch-mode`

## Closed before tasks#468 merged

These were on their way to a backlog. A check against trails `main` (bbbcd8c50f) found each one shipped, or its premise gone. `tasks show <id>` gives the reason and the evidence. They were closed first, before the rest.

| story                                                                  | from |
| ---------------------------------------------------------------------- | ---- |
| `add-assertion-mismatch-gate-to-pre-pr-checklist`                      | 0127 |
| `api-build-emit-baselines-from-tags`                                   | 0127 |
| `api-build-migrate-arel-reasons-into-jsdoc`                            | 0127 |
| `api-build-stub-generation-phase`                                      | 0127 |
| `arms-skeleton-typed-catch-rethrow-is-not-an-invented-throw`           | 0127 |
| `assert-helpers-do-not-increment-assertion-counter`                    | 0025 |
| `body-pins-seed-floor-at-release`                                      | 0025 |
| `burn-down-the-ambiguous-parent-remainder`                             | 0127 |
| `claude-md-truthiness-rule-should-cite-isrubytruthy`                   | 0025 |
| `compare-population-enrollment-misses-two-ratchets`                    | 0025 |
| `converge-autosave-association-remaining-canonical-shadows-arm-guard`  | 0025 |
| `declaration-only-mysql2-client-readers-and-struct-attributes-writer`  | 0156 |
| `extra-surface-does-not-apply-token-renames-to-class-names`            | 0127 |
| `extra-surface-fold-ts-always-allowed`                                 | 0127 |
| `extra-surface-ratchet-widen-beyond-arel`                              | 0025 |
| `extractor-misses-nested-class-expressions-rack-session-cookie-base64` | 0127 |
| `i18n-api-tests-port-interpolation-and-link`                           | 0156 |
| `keep-missing-rails-call-reason-through-no-freeform-comments`          | 0127 |
| `log-subscriber-level-helpers-forward-block`                           | 0156 |
| `log-subscriber-level-methods-take-rails-names-and-progname-block`     | 0156 |
| `mattr-accessor-default-function-is-a-value-not-a-block`               | 0156 |
| `mirrors-anchor-integrity-check`                                       | 0127 |
| `move-nested-attributes-autosave-describes-to-their-rails-file`        | 0025 |
| `move-remaining-railsless-autosave-describes-to-trails-sibling`        | 0025 |
| `moves-reports-a-reopening-credited-member-as-misplaced`               | 0127 |
| `no-conditional-in-test-rejects-the-in-memory-db-arm`                  | 0127 |
| `no-freeform-comments-strips-a-receipts-reason`                        | 0127 |
| `no-receipt-shape-for-an-extra-call-or-guard`                          | 0025 |
| `parity-api-maps-activerecord-rails-generators-into-trailties`         | 0127 |
| `parity-instance-new-action-pairs-with-new-method`                     | 0156 |
| `port-railtie-load-index-actiontext-engine-hooks-mime-to-a`            | 0156 |
| `price-assertion-ratchet-hard-gate-promotion`                          | 0127 |
| `rails-comparison-critical-path-is-ts-api-and-eslint-excludes`         | 0127 |
| `register-table-and-disposition-docs`                                  | 0097 |
| `resolve-skipped-composite-fk-nullify-regression-guard`                | 0025 |
| `restore-resolution-shape-rationale-docs`                              | 0127 |
| `shard-unscoped-unported-files-by-exclusion-reason`                    | 0097 |
| `tasks-commit-hook-stderr-lost-on-success`                             | 0025 |
| `tasks-dir-test-seam-for-read-path`                                    | 0025 |
| `walk-ts-files-follows-node-modules-symlinks`                          | 0127 |
| `wide-ratchet-reseed-reorders-same-method-entries`                     | 0127 |

## To another package's backlog

| story                                                              | from | to   |
| ------------------------------------------------------------------ | ---- | ---- |
| `serializable-attributes-drops-module-owned-method-names`          | 0156 | 0295 |
| `arity-rows-surfaced-by-file-scoped-candidates`                    | 0156 | 0296 |
| `converge-async-lease-call-rows-left-from-rfc0126`                 | 0156 | 0296 |
| `drop-bespoke-models-from-moved-autosave-trails-tests`             | 0025 | 0296 |
| `name-stories-for-activerecord-malformed-deviation-receipts`       | 0127 | 0296 |
| `restore-permanent-skip-markers-lost-to-connection-adapters-sweep` | 0127 | 0296 |
| `timestamp-current-time-reads-time-now`                            | 0156 | 0296 |
| `activesupport-arms-on-top-level-functions-remainder`              | 0156 | 0299 |
| `assertion-default-messages-evaluate-on-the-passing-path`          | 0127 | 0299 |
| `module-member-arm-rows-activesupport-actionview`                  | 0156 | 0299 |
| `stub-const-async-arm-and-rejection-tests`                         | 0156 | 0299 |
| `verify-time-zone-mapping-and-country-zone-tables-against-source`  | 0025 | 0299 |
| `xmlmini-engine-subclasses-per-file`                               | 0025 | 0299 |
| `arel-select-manager-substring-assertions`                         | 0025 | 0301 |
| `lint-tz-stub-requires-local-zone-memo-reset`                      | 0127 | 0308 |
| `uri-gid-hash-and-eql-follow-uri-generic`                          | 0156 | 0314 |
| `i18n-api-tests-port-missing-api-test-files`                       | 0156 | 0316 |
| `listen-kernel-pathname-call-args`                                 | 0280 | 0322 |
| `sqlite3-perform-query-batch-arm-drops-execute-batch2-result`      | 0156 | 0352 |
| `website-is-outside-pnpm-typecheck`                                | 0127 | 0368 |
| `website-typedoc-backslash-angle-double-escaped`                   | 0127 | 0368 |

## To the parity backlog, 0332

| story                                                                          | from |
| ------------------------------------------------------------------------------ | ---- |
| `activerecord-gate-report-only-arm-tokens`                                     | 0156 |
| `add-eslint-exclude-baseline-generators-to-pre-pr-checklist`                   | 0127 |
| `allow-no-rails-equivalent-tags-on-private-members`                            | 0025 |
| `ancestor-chain-cannot-cross-a-package-boundary`                               | 0127 |
| `api-build-unmatched-expectation-attribution`                                  | 0127 |
| `ar-dump-prewarm-should-fail-fast`                                             | 0127 |
| `arm-throw-marks-left-above-their-measurement`                                 | 0127 |
| `assert-empty-table-disagrees-with-kind-gate`                                  | 0127 |
| `assertion-ratchet-report-mode`                                                | 0127 |
| `assertion-value-loose-pairing-is-greedy`                                      | 0127 |
| `attribute-on-load-include-to-hook-target-class`                               | 0127 |
| `audit-loop-try-rescue-arm-strata-for-gating`                                  | 0127 |
| `block-param-marks-left-above-their-measurement`                               | 0127 |
| `body-pins-cover-only-the-first-def-of-a-multiply-defined-name`                | 0127 |
| `body-pins-pin-scopes-by-package-and-takes-reason`                             | 0127 |
| `call-arg-gate-drops-negated-constants`                                        | 0127 |
| `call-args-walker-folds-fail-new-like-raise-new`                               | 0127 |
| `call-gate-prepend-credit-proves-an-array-receiver`                            | 0127 |
| `capture-hash-keys-from-paren-less-const-update`                               | 0127 |
| `chat-call-args-naming-converge`                                               | 0280 |
| `ci-filter-gate-guard-covers-every-gated-job`                                  | 0025 |
| `ci-suite-coverage-guard-ignores-vitest-include`                               | 0127 |
| `complete-call-arg-descriptor-grammar-both-sides`                              | 0025 |
| `cross-package-include-twin-names-are-one-level-and-fqn-only`                  | 0127 |
| `decide-get-prefix-candidate-for-ruby-readers`                                 | 0127 |
| `declare-class-property-is-not-extracted-as-bodyless`                          | 0127 |
| `detect-duplicated-guard-from-rebase-automerge`                                | 0127 |
| `errinfo-exemption-is-keyed-by-package-not-class-path`                         | 0127 |
| `extra-surface-ratchet-cli-has-no-tests`                                       | 0127 |
| `extract-ts-api-cache-key-wiring-untested`                                     | 0127 |
| `extract-ts-api-worker-dispatch-runs-before-module-consts`                     | 0127 |
| `extractor-conflates-included-block-extend-with-body-extend`                   | 0127 |
| `extractor-does-not-model-private-class-method`                                | 0127 |
| `extractor-schema-entity-level-fields`                                         | 0127 |
| `extractor-schema-token-hashes-imported-modules`                               | 0156 |
| `fix-epipe-gate-inversion-in-gate-trace`                                       | 0127 |
| `full-lint-heap-footprint-grows-with-the-tree`                                 | 0127 |
| `gate-the-wrong-file-moves-population`                                         | 0127 |
| `guard-sibling-generated-manifests-against-truncation`                         | 0127 |
| `include-arm-compares-against-the-includers-declaration-not-the-defining-body` | 0127 |
| `invented-arm-receipt-is-rejected-on-declarations-the-comparison-omits`        | 0127 |
| `invented-arms-on-class-owned-and-shared-body-pairs`                           | 0156 |
| `journey-scanner-last-segment-collision-drops-order`                           | 0025 |
| `lib-test-modules-enrollment-single-source-and-import-resolved`                | 0156 |
| `lint-all-re-vendor-arm-matches-only-rule-inputs`                              | 0127 |
| `literal-constants-cannot-carry-a-no-rails-equivalent-receipt`                 | 0127 |
| `make-new-package-registration-self-maintaining`                               | 0025 |
| `make-parity-schema-dump-importable-and-test-index-mapping`                    | 0127 |
| `map-rails-helper-twin-assertion-kinds`                                        | 0156 |
| `method-order-manifest-omits-initialize-copy-so-copy-hooks-sort-last`          | 0025 |
| `missing-rails-args-receipt-inert-on-interface-resolved-pair`                  | 0127 |
| `moves-residue-stories-cite-the-pre-8412-population`                           | 0127 |
| `nested-entity-privacy-unreachable-for-class-methods`                          | 0127 |
| `no-freeform-comments-keeps-a-receipts-continuation-lines`                     | 0127 |
| `no-freeform-comments-leaves-orphaned-comment-fragments`                       | 0127 |
| `no-freeform-comments-rejects-a-lone-multiline-norailsequivalent`              | 0127 |
| `no-freeform-comments-strips-structured-skip-annotation`                       | 0127 |
| `object-literal-initialize-hook-is-not-extracted`                              | 0127 |
| `on-demand-lint-rewritten-command`                                             | 0127 |
| `operator-wording-outside-claude-md`                                           | 0127 |
| `optional-call-where-rails-calls-unconditionally-is-unmeasured`                | 0156 |
| `order-stream-drops-zero-arg-hash-construction`                                | 0156 |
| `param-names-and-arity-duplicate-the-trailing-callback-set`                    | 0127 |
| `parity-query-baseline-drift`                                                  | 0127 |
| `predicate-kind-mounted-helpers-default-url-options-extractor-false-positive`  | 0156 |
| `private-declarations-cannot-carry-a-no-rails-equivalent-receipt`              | 0127 |
| `rails-file-structure-lint-step-reruns-full-ruleset`                           | 0127 |
| `rails-file-structure-order-non-class-declarations`                            | 0025 |
| `rails-private-jsdoc-registered-against-empty-manifest`                        | 0127 |
| `rails-test-name-parity-rollout-abstractcontroller`                            | 0127 |
| `rails-test-name-parity-rollout-actioncontroller`                              | 0127 |
| `rails-test-name-parity-rollout-actiondispatch`                                | 0127 |
| `rails-test-name-parity-rollout-activemodel`                                   | 0127 |
| `rails-test-name-parity-rollout-activerecord`                                  | 0127 |
| `rails-test-name-parity-rollout-activesupport`                                 | 0127 |
| `rails-test-name-parity-rollout-rack`                                          | 0127 |
| `rails-test-name-parity-rollout-trailties`                                     | 0127 |
| `raises-assertion-compares-exception-class`                                    | 0025 |
| `ratified-claude-md-section-needs-a-decision-history-entry`                    | 0127 |
| `record-call-gate-stats-per-package`                                           | 0097 |
| `registered-permanent-skip-stubs-score-as-extra-ts-only`                       | 0127 |
| `remaining-eslint-exclude-lists-become-counts`                                 | 0127 |
| `report-distinguish-unenforceable-mixin-shapes`                                | 0127 |
| `retire-receipts-covering-nothing-outside-activerecord`                        | 0025 |
| `reviewer-seed-fidelity-checklist-and-justified-bar`                           | 0025 |
| `ruby-extractor-class-methods-block-leaks-private`                             | 0127 |
| `ruby-extractor-emits-mixin-tests-per-includer`                                | 0025 |
| `ruby-extractor-reads-defs-inside-conditionals`                                | 0025 |
| `run-check-call-args-for-same-name-second-owners`                              | 0156 |
| `run-twitter-clone-typecheck-in-ci`                                            | 0127 |
| `schema-compare-baseline-canonical-encoding-check`                             | 0127 |
| `scope-delegate-lookup-by-accessor-return-type`                                | 0127 |
| `score-private-surface-in-parity-api-extra`                                    | 0025 |
| `shard-api-compare-comparison-artifacts`                                       | 0097 |
| `shard-api-compare-extraction-manifests`                                       | 0097 |
| `shared-shard-helper`                                                          | 0097 |
| `significant-missing-calls-positional-parameter-sprawl`                        | 0127 |
| `speed-up-lint-deps-and-detached-jsdoc-gates`                                  | 0127 |
| `stale-tag-gate-blind-to-unharvested-declarations`                             | 0025 |
| `stamp-define-module-visibility-on-inline-section-members`                     | 0127 |
| `start-worktree-branch-must-not-track-main`                                    | 0127 |
| `story-citations-name-an-rfc-nothing-verifies`                                 | 0127 |
| `string-inflections-pair-with-inflector-bodies-through-the-file-override`      | 0156 |
| `structural-duplicates-report-erases-regex-literal-source`                     | 0156 |
| `sweep-the-tooling-trees-in-no-freeform-comments`                              | 0127 |
| `sync-stats-backfill-job-log-backlog`                                          | 0025 |
| `sync-stats-reparse-logs-scope`                                                | 0025 |
| `test-compare-deliberate-gate-deviation-marker`                                | 0127 |
| `test-compare-drops-enclosing-module-from-describe`                            | 0127 |
| `test-compare-rspec-context-and-top-level-constant-describe`                   | 0127 |
| `triage-generic-seed-wide-baseline-by-call-cluster`                            | 0127 |
| `triage-no-counterpart-extra-surface-population`                               | 0025 |
| `ts-assertion-extractor-counts-one-ruby-version-arm`                           | 0127 |
| `ts-extractor-arity-pairing-nondeterministic-reader-writer`                    | 0156 |
| `ts-extractor-lambda-argument-vs-block-order`                                  | 0156 |
| `ts-member-claim-resolves-by-rank-not-file-order`                              | 0127 |
| `unported-live-test-guard-is-red-with-vendor-populated`                        | 0127 |
| `unreachable-rails-arm-has-no-receipt-vehicle`                                 | 0127 |
| `void-return-report-credits-reads-of-homonym-methods`                          | 0156 |
| `walk-constants-walks-plain-object-modules`                                    | 0127 |
| `when-list-fold-credits-per-clause-by-class-names`                             | 0156 |
| `written-receipt-deduped-behind-mixin-copy-escapes-gates`                      | 0025 |

## What was done

On 2026-12-24, after tasks#468 merged:

1. 172 stories were moved with `tasks rehome`: 29 to this RFC, 122 to 0332 and 21 to other packages' backlogs.
2. The 51 stories in "Closed: the premise is gone" and "Closed: part of the second engine" were closed with the reason given there.
3. Ten stories now depend on `stats-feed-pinned-to-the-parsers-trailmap-runs`, and `parity-explain-absorbs-rails-find` no longer depends on a closed engine story.
4. The 14 drafts this RFC takes up were made ready.
5. 0097, 0127, 0156, 0280 and 0285 became `superseded`, and 0025 `closed`.

`stats-artifact-soak-before-the-ci-job-changes` stays `blocked`; its body says when to release it and how to close it.

RFC 0392 is not in this list. It stays active until its own open stories are done.
