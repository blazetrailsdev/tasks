---
rfc: "0489-package-rfc-tail"
title: "Empty 29 of the smallest package RFCs"
status: active
created: 2027-01-01
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - actioncable
  - actionmailbox
  - app-parity
  - crass
  - dalli
  - devise-passwordless
  - did-you-mean
  - globalid
  - html-sanitizer
  - image-processing
  - inertia
  - jbuilder
  - listen
  - lograge
  - mail
  - mysql2
  - oauth2
  - omniauth-saml
  - pagy
  - pundit
  - rack-session
  - rackup
  - ruby-compat
  - trailties
  - tzinfo
  - vite-assets
  - vite-trails
clusters:
  - wrong-answers
  - app-tooling
  - saml
  - port-shape
  - tests
  - ruling
related-rfcs:
  - "0275-reopenable-modules"
  - "0382-surfaced-deviations-into-package-rfcs"
  - "0398-dalli-parity-100"
  - "0479-running-an-app-in-production"
priority: 6
---

# RFC 0489 — Empty 29 of the smallest package RFCs

## Summary

This RFC starts from 29 package RFCs that held one to three open stories each, 50 in all. A story there never enters the ready queue, so small work waits until someone spawns it by hand. It takes the 36 of the 50 that still need work or a ruling. Each of the 50 was checked against trails first: six were closed, and eight need no code and wait for the operator to close them.

## Motivation

On 2027-01-01, 68 of 144 package RFCs held 983 open stories. The 50 stories were picked from the smallest RFCs first, skipping any RFC with a blocked story, and the list stopped at 50. That limit leaves out a few RFCs that also hold three; Non-goals names them. Emptying them leaves 39 package RFCs with open work.

| Result of the check                  | Stories | What happens                               |
| ------------------------------------ | ------- | ------------------------------------------ |
| Holds                                | 35      | moves here                                 |
| Needs a ruling                       | 1       | moves here                                 |
| Holds, but Ruby has no caller either | 8       | stays; proposed for a `PERMANENT:` closure |
| Already fixed                        | 5       | closed                                     |
| Premise wrong                        | 1       | closed                                     |

The check read trails at `00ffb1e3a4` and the vendored sources. `a376c22157` landed during it and changed files in dalli and pagy; the stories for those two were read again there. Entries marked **Ran** were also run. Ruby itself was not run.

## Design

### Rules for every story

- Start with a test that fails on `main`, unless the story only changes types or tests.
- Read the note beside the story below before its body. Several bodies have gone out of date, and the story files were not edited.
- The estimate for a story without one is a suggestion, marked _est._ The 36 add up to about 2,555 LOC: 1,680 from 22 stories and 875 suggested for 14.

### `wrong-answers` (11)

An app that passes a valid value, or overrides a method, gets the wrong result.

- `channel-base-readers-are-fields-a-subclass-cannot-override` (50): `packages/actioncable/lib/channel/base.ts:100-102` declares three fields that hide a subclass's getter.
- `pubsub-adapter-load-messages-say-package-not-gem` (_est._ 10): `packages/actioncable/lib/server/configuration.ts:76` and `:82` still say "gem". The wording was ruled on in trails#10414.
- `globalid-sgid-expires-in-takes-a-duration` (80): `packages/globalid/lib/signed-global-id.ts:170-175` multiplies seconds and reads a module variable, where Ruby calls `from_now` and `self.class.expires_in`.
- `uri-gid-hash-and-eql-follow-uri-generic` (60): **Ran.** `rbEql` of two equal GIDs is `false`. `packages/ruby-compat/lib/uri/generic.ts:648` has `equals` only.
- `oauth2-client-reads-hash-and-mash-options` (150): `packages/oauth2/lib/client.ts` still copies with a spread and reads with `Object.entries`, so a `Hash` or `Mash` looks empty.
- `net-http-adapter-reads-read-and-write-timeouts` (60): `packages/oauth2/lib/connection.ts:674-679` reads `timeout` and `openTimeout` only.
- `default-adapter-reads-the-environment-proxy` (_est._ 120): `packages/oauth2/README.md:71` says that `HTTP_PROXY` is not read.
- `lines-parser-symbolize-names-answers-symbol-keys` (40): **Ran.** `:foo=1 foo=2` parses to the one key `":foo"`, from `packages/lograge/lib/lines/parser.ts:117`.
- `crass-remaining-options-ruby-truthiness` (30): `packages/crass/lib/tokenizer.ts:202` and `packages/crass/lib/parser.ts:295`, `:507` and `:630` still use JS truthiness or `??`.
- `xsrf-cookie-refresh-drops-the-to-sym-arm` (_est._ 20): **Ran.** `packages/inertia/lib/configuration.ts:285-293` leaves out `to_sym`, and the arms report lists the pair. Both criteria can be met: convert a string with `toSym`, compare it with the options spelled `":always"` and `":lazy"`, build the message with `rbInspect`, and **return the bare name**, since `xsrf-cookie-refresh-policy.ts:27` compares it with `"lazy"`. A trial of that cleared the row, and the configuration and request tests passed. The example `":lax"` in the story is wrong: it is not an option, and Ruby refuses it too.
- `dalli-quiet-flag-on-thread-current` (60): `packages/dalli/lib/client.ts:352-361` still stores the flag through `Fiber`. It does not have to wait for `thread-aref-is-fiber-local`, as its text suggests. `with_deadline` made the same change in trails#11862 (RFC 0398) with `Thread.forkLocal`, at `client.ts:370-386`; follow that.

### `app-tooling` (6)

Serving, installing, building and type-checking an app.

- `node-handler-binds-every-localhost-address` (_est._ 80): `packages/rackup/lib/handler/node.ts` passes one host to `server.listen`, and `packages/trailties/test/engine/commands.test.ts:144` still requests `localhost` to avoid the fault. RFC 0479 leaves this story to its package RFC on purpose: it is about the development default, not production.
- `node-handler-run-blocks-while-serving` (_est._ 90): `Node.run` returns once it listens. The guard that makes up for it is in two files, each with a receipt that names this story: `packages/trailties/lib/bin.ts:35-36` and `packages/trailties/lib/commands.ts:36-37`. The story mentions only the first. It edits the same method as the story above, so do that one first.
- `vite-assets-default-config-loads-without-top-level-await` (_est._ 60): the `await` is at `packages/vite-assets/lib/config.ts:287`.
- `vite-install-passes-every-js-dependency-to-the-package-manager` (40): the override is at `packages/vite-trails/lib/cli.ts:178-187`. The story it waited for is done (trails#11760). The generator asks for `vite ^8.4.6` and the package's default is `^8.0.0`, so the two still have to be matched.
- `parity-config-type-checks-without-optional-peers` (_est._ 90): `packages/app-parity/lib/levels.ts:2` still reaches `sibling.ts`, which names both optional peers in its types.
- `pundit-policy-templates-emit-declarations` (60): both templates in `packages/pundit/lib/generators/pundit/` still write `static Scope = class`, and the generated `tsconfig.json` has no `declaration`.

### `saml` (2)

Two ruby-saml features that trails refuses. Both edit `packages/omniauth-saml/lib/ruby-saml/response.ts`, so do them one after the other. They decide which encrypted data is trusted, so give both a security review.

- `omniauth-saml-tries-every-sp-decryption-key` (130): `settings.ts:415` raises for a second key. First, since the next story can then use `decryptMulti`.
- `omniauth-saml-decrypts-encrypted-id-and-attribute` (220): `response.ts:502` and `slo-logoutrequest.ts:49` raise.

### `port-shape` (9)

The behaviour is mostly right and the code does not have Ruby's shape.

- `actionmailbox-implicit-controller-namespaces` (120): the seats are at `packages/actionmailbox/lib/action-mailbox.ts:61-67`.
- `html-sanitizer-parser-concerns` (200): `packages/html-sanitizer/lib/sanitizer.ts` repeats four methods in six classes. The story it waited for is done (trails#11756).
- `builder-members-declare-the-block-ruby-takes` (_est._ 40): **Ran.** The report lists five rows now, not two: `operation` and `method_missing` on both `Builder` and `Chainable`, and `Processor#apply_operation`.
- `jbuilder-api-rendering-includes-action-view-rendering` (_est._ 60): `packages/jbuilder/lib/railtie.ts` still leaves the include out. The ruling the story asks for may already exist: modules marked `[reopenable]` (RFC 0275, `docs/porting/modules.md`, 2026-12-04) pass a later include on to their includers. Try that first.
- `listen-kernel-pathname-call-args` (_est._ 60): `packages/listen/parity.config.ts` still holds the exemption. The three calls now pass a plain string, not `new Pathname(path)` as the story says.
- `pundit-trailtie-extends-trails-trailtie-by-name` (30): `packages/pundit/lib/trailtie.ts:6` still has the `BaseTrailtie` alias.
- `rack-session-cookie-marshal-class-path-truncated` (40): **Ran.** The built package answers `Base64::Marshal`. Under vitest the answer is already right, because its class-path setup supplies it, so the test must run without that setup.
- `unpack-on-js-string-reads-utf8-bytes` (80): ruby-compat is fixed, and what is left is the wrapping at `packages/mail/lib/multibyte/unicode.ts:397`, `:409` and `:512`. 20 LOC is likely enough.
- `mysql2-client-errors-pinned-to-connector-c-errmsg` (40): `packages/mysql2/lib/client.ts:101-107` has no pinned source, and `ENOENT` is still mapped on every path (`:235`).

### `tests` (7)

Test files that do not do what the Ruby file does.

- `actionmailbox-controller-tests-run-integration-test-callbacks` (80): the file-level hooks are at `packages/actionmailbox/test/test-helper.ts:12-19`.
- `writebook-vips-heif-loader-tests` (60): **Ran.** The story says that no HEIF loader exists. One does since trails#11390, which loads `vips-heif.wasm` (`packages/image-processing/lib/vips.ts:17`). Header bytes of both types reach `VipsForeignLoadHeifFile`, which then rejects them as incomplete. So no ruling is needed: both tests can run once the probe reads which loader was chosen.
- `mysql2-invalid-datetime-spec-mysql8-arm` (20): `packages/mysql2/test/statement.test.ts:441` has one arm of two. CI does not run MySQL 8, so the worker must run `mysql:8` by hand.
- `unpack-supports-m-base64-directive` (30): **Ran.** `unpack` supports `m0` now. What is left is four reads in `packages/rack-session/test/cookie.test.ts` (`:111`, `:130`, `:149`, `:646`).
- `tzinfo-country-timezone-tests-setup-saves-source-only` (_est._ 150): `country.test.ts:14` still has its own data source, and `timezone.test.ts:283` still swaps it. The estimate allows for faults in the port that the real data may show.
- `dalli-integration-tests-race-on-shared-flush` (_est._ 40): the `runtime` project in `vitest.config.ts` still runs these files in parallel. The race was not reproduced here.
- `pagy-console-test-asserts-strict-module-lt` (_est._ 15): `packages/pagy/test/pagy/modules/console.test.ts:34` still asserts `<=`.

### `ruling` (1)

- `name-error-local-variables-ruling` (_est._ 40): see Open questions.

### Closed after the check (6)

| Story                                                       | Was in | Reason                                                                                                                                                                      |
| ----------------------------------------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `examples-typecheck-output-reds-the-cli-twitter-clone-test` | 0297   | Fixed by trails#12113. The test checks a copy without `.trails` (`cli.test.ts:84-90`). **Ran** with `.trails` present.                                                      |
| `tsc-wrapper-views-test-cold-build-timeout`                 | 0297   | Fixed by trails#11753. The project's timeout is 30s (`vitest.config.ts:1415`). **Ran** in 7.6s.                                                                             |
| `chunky-png-constant-residue-burndown`                      | 0307   | Fixed by trails#11984. The package has no residue file. **Ran** the class-path check.                                                                                       |
| `listen-monotonic-time-port-clock-fallback-arms`            | 0322   | Fixed by trails#11624. All three arms are at `monotonic-time.ts:6-18`. **Ran** the specs.                                                                                   |
| `mysql2-client-closed-reads-connected`                      | 0328   | Fixed by trails#11533. `client.ts:1434-1436` returns `!this.connected`. Read only.                                                                                          |
| `responders-private-methods-nothing-reads`                  | 0345   | `FALSIFIED:` Ruby calls the method by a built name (`responder.rb:305`), and so does the port (`responder.ts:269-273`). **Ran:** breaking the method made three tests fail. |

### Proposed for closure: eight `*-private-methods-nothing-reads` stories

They can run as one cluster, and the check they ask for is done, so no worker is needed. None of the methods has a caller in Ruby, by name, through `send`, or by a built name. Each story says that it then closes `PERMANENT:`. RFC 0262 closed `chat-private-methods-nothing-reads` that way. They stay in their package RFCs until the operator rules.

| Story                                                | Methods                                                                                | What the search of the vendored source found                                                                    |
| ---------------------------------------------------- | -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `rack-cache-private-methods-nothing-reads`           | `read_option`                                                                          | only its definition, `options.rb:161`                                                                           |
| `solid-cache-private-methods-nothing-reads`          | `node_count`                                                                           | only the `attr_reader`, `maglev_hash.rb:25`; `:31` is a local                                                   |
| `chunky-png-private-methods-nothing-reads`           | `decode_png_str_scanline_sub_none`, `encode_png_str_scanline_none`                     | only the definitions; the filter table (`png_encoding.rb:213-218`) answers `nil` for no filter                  |
| `rails-html-sanitizer-private-methods-nothing-reads` | `remove_xpaths`                                                                        | only its definition, `sanitizer.rb:27`, and one test                                                            |
| `mail-private-methods-nothing-reads`                 | `value_encoding_from_string`, `get_group_addresses`                                    | only the definitions, `encodings.rb:249` and `common_address_field.rb:152`. The gate no longer counts the first |
| `tzinfo-private-methods-nothing-reads`               | `country`, `country_index`                                                             | only the definitions; a `TZInfo::Data` index file calls them                                                    |
| `pagy-private-methods-nothing-reads`                 | `offset?`, `search?`, `keyset?`                                                        | only the definitions, `pagy.rb:47-51`; its `send` calls name other methods or a caller's key                    |
| `pundit-private-methods-nothing-reads`               | `skip_authorization`, `verify_authorized`, `skip_policy_scope`, `verify_policy_scoped` | only the definitions, `authorization.rb:103-198`; an app's controller calls them                                |

Ten more stories of this kind are open in other package RFCs, such as `thor-private-methods-nothing-reads` in 0354-thor. They were not checked.

## Non-goals

- **arel, turbo, activejob and sidekiq:** their package RFCs are as small, but each has a blocked story.
- **Five more package RFCs with three open stories and none blocked:** 0319-jwt, 0336-rack-attack, 0344-rake, 0354-thor and 0442-state-machines-activerecord. The list was capped at 50 stories and full without them, and their stories have not been checked. They can go into a second round.
- **New stories for the same packages:** they go to the package RFC, as always. This RFC does not grow.
- **The dead-port gate:** it cannot read a name built by `camelize` over a template, so it still counts `jsonResourceErrors`. That belongs to `parity` and has no story yet.

## Alternatives considered

- **Spawn the stories by hand from the package RFCs:** it works, but 29 RFCs then stay open for 36 small stories.
- **Move the stories into the active RFC nearest to each:** few have one, and each of those RFCs has a goal that these stories do not serve.
- **Move all 44 open stories:** eight of them have no work left, so moving them would only add to the count here.

## Rollout

`<rfc>` is the numbered name the finalizer gives this RFC.

1. **Merge**, then check that the RFC has its number and is ingested.
2. **Move the 36 stories.** Check first that none was claimed or closed since 2027-01-01. 21 of the 29 package RFCs are then empty; two of those already are.

   ```bash
   tasks rehome \
     channel-base-readers-are-fields-a-subclass-cannot-override \
     pubsub-adapter-load-messages-say-package-not-gem \
     globalid-sgid-expires-in-takes-a-duration \
     uri-gid-hash-and-eql-follow-uri-generic \
     oauth2-client-reads-hash-and-mash-options \
     net-http-adapter-reads-read-and-write-timeouts \
     default-adapter-reads-the-environment-proxy \
     lines-parser-symbolize-names-answers-symbol-keys \
     crass-remaining-options-ruby-truthiness \
     xsrf-cookie-refresh-drops-the-to-sym-arm \
     dalli-quiet-flag-on-thread-current \
     node-handler-binds-every-localhost-address \
     node-handler-run-blocks-while-serving \
     vite-assets-default-config-loads-without-top-level-await \
     vite-install-passes-every-js-dependency-to-the-package-manager \
     parity-config-type-checks-without-optional-peers \
     pundit-policy-templates-emit-declarations \
     omniauth-saml-tries-every-sp-decryption-key \
     omniauth-saml-decrypts-encrypted-id-and-attribute \
     actionmailbox-implicit-controller-namespaces \
     html-sanitizer-parser-concerns \
     builder-members-declare-the-block-ruby-takes \
     jbuilder-api-rendering-includes-action-view-rendering \
     listen-kernel-pathname-call-args \
     pundit-trailtie-extends-trails-trailtie-by-name \
     rack-session-cookie-marshal-class-path-truncated \
     unpack-on-js-string-reads-utf8-bytes \
     mysql2-client-errors-pinned-to-connector-c-errmsg \
     actionmailbox-controller-tests-run-integration-test-callbacks \
     writebook-vips-heif-loader-tests \
     mysql2-invalid-datetime-spec-mysql8-arm \
     unpack-supports-m-base64-directive \
     tzinfo-country-timezone-tests-setup-saves-source-only \
     dalli-integration-tests-race-on-shared-flush \
     pagy-console-test-asserts-strict-module-lt \
     name-error-local-variables-ruling \
     --to <rfc> --reason "Gather the small package RFCs into one"
   ```

3. **Bring the story files up to date**, in one PR to this repo. A worker reads the story and not this README, so this comes before activation. For each story, set the `cluster` and any suggested `est-loc`, and copy in its note where the body is out of date. These acceptance criteria have to change:
   - `xsrf-cookie-refresh-drops-the-to-sym-arm`: add that the getter still returns the bare name, and drop the `":lax"` example. The title and both criteria stay.
   - `node-handler-run-blocks-while-serving`: the guard and receipt in `commands.ts` go too.
   - `writebook-vips-heif-loader-tests`: no ruling is needed.
   - `jbuilder-api-rendering-includes-action-view-rendering`: try a reopenable module first.
   - `builder-members-declare-the-block-ruby-takes`: five rows, not two.
   - `rack-session-cookie-marshal-class-path-truncated`: the test runs without vitest's class-path setup.

   The same PR sets the `deps` where two stories edit the same code: `node-handler-run-blocks-while-serving` after `node-handler-binds-every-localhost-address`, `default-adapter-reads-the-environment-proxy` after `net-http-adapter-reads-read-and-write-timeouts`, and `omniauth-saml-decrypts-encrypted-id-and-attribute` after `omniauth-saml-tries-every-sp-decryption-key`.

4. **Settle the open questions.** If the operator agrees to the second one, close the eight; the other eight package RFCs are then empty too.
5. **Activate:** `tasks rfc-status <rfc> active`. Two stories are already ready and can be claimed from that moment: `uri-gid-hash-and-eql-follow-uri-generic` and `dalli-quiet-flag-on-thread-current`. Both are in Phase 1 and wait for nothing, so leave them as they are. Mark the others ready one phase at a time, with `tasks status-set <ids> ready --from draft`. The command refuses the whole batch if one story is not a draft. Check `raw_status` in `tasks show`, because `status` reads `draft` for a ready story while its RFC is not active.
   - **Phase 1:** the other nine `wrong-answers` stories.
   - **Phase 2:** the six `app-tooling` and two `saml` stories.
   - **Phase 3:** the nine `port-shape` and seven `tests` stories.
   - **After its ruling:** `name-error-local-variables-ruling`.

## Verification

- All 36 stories are `done` or `closed`.
- None of the 50 stories is open in the 29 package RFCs.
- The exemption in `packages/listen/parity.config.ts`, `TOP_LEVEL_AWAITS` in `scripts/test-deps/yaml-optional-dependency.test.ts`, and the receipts in `packages/jbuilder/lib/railtie.ts`, `packages/trailties/lib/bin.ts` and `packages/trailties/lib/commands.ts` that name these stories are gone.

## Open questions

Both have to be settled before the RFC becomes `active`. Neither holds up the merge.

1. **What does `NameError#local_variables` answer in trails?** did_you_mean suggests local variables from it, and a JS frame does not expose its locals. Two Ruby tests depend on it (`vendor/did_you_mean/v1.6.3/test/spell_checking/test_variable_name_check.rb:54-62` and `:141-151`), and neither is ported.
   - **Ratify the limit (recommended).** Add it to `docs/porting/runtime-facts.md` and park both tests as `PERMANENT-SKIP:`. The port already answers `[]` (`variable-name-checker.ts:64`).
   - **Let the code that raises pass the names.** Both tests could then run, but nothing else would pass them, so an app would see no difference.
2. **Close the eight `*-private-methods-nothing-reads` stories as `PERMANENT:`?** Recommended, for the reasons above.

## Changelog

- 2027-01-01: initial RFC
