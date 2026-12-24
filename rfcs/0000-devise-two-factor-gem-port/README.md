---
rfc: "0000-devise-two-factor-gem-port"
title: "@blazetrails/devise-two-factor and @blazetrails/rotp: port devise-two-factor 6.4.1 and rotp 6.4.0 to full API and test parity"
status: draft
created: 2026-12-23
updated: 2026-12-23
owner: "@deanmarano"
packages:
  - rotp
  - devise-two-factor
  - activerecord
  - parity
clusters:
  - rotp
  - two-factor-framework
  - two-factor-core
  - two-factor-app
  - two-factor-close
related-rfcs:
  - "0309-devise"
  - "0388-devise-passwordless-gem-port"
  - "0389-devise-security-gem-port"
  - "0407-flipper-gem-port"
  - "0415-paper-trail-gem-port"
  - "0416-pundit-gem-port"
---

<!-- Unnumbered until merge: `scripts/finalize-rfc.mjs` swaps 0000 for the
     assigned number at merge. -->

# RFC — `@blazetrails/devise-two-factor` and `@blazetrails/rotp`: port devise-two-factor and rotp

## Summary

Port two gems to two new published packages:

- [rotp](https://github.com/mdp/rotp) 6.4.0 (tag `v6.4.0`, SHA
  `50be75c5214cac20d9a39b59c30e48b738ee09a3`, MIT) to `@blazetrails/rotp`. It
  makes and checks one-time codes.
- [devise-two-factor](https://github.com/devise-two-factor/devise-two-factor)
  6.4.1 (tag `v6.4.1`, SHA `5e74a938293510d736f1e81c317198f0dba14fa7`, MIT) to
  `@blazetrails/devise-two-factor`. It makes Devise ask for a code as well as a
  password.

Both were the latest release on 2026-12-23. The target is 100% on `parity:api`
and all 119 upstream examples (91 and 28). The work is 15 stories, about 5,120
estimated lines.

This is authentication code, and upstream's own tests do not cover sign-in: they
have no example for either Warden strategy, for encryption, or for a real
database. The port adds those tests. Two things need the operator: whether to
close a race that lets one code sign in twice (Open question 1), and how loudly
to report a setup that turns two-factor off (Open question 2).

## Motivation

- **trails has no two-factor sign-in.** `packages/` has devise, devise-invitable,
  devise-passwordless and devise-security. A search of `rfcs/`, `archive/` and
  trails at `e26a02cb74` for `two.factor`, `rotp` and `totp` found nothing.
- **Both gems are widely used.** RubyGems counted 64.7M downloads of
  devise-two-factor and 150.9M of rotp on 2026-12-23. A Rails app that uses them
  cannot move to trails without its users enrolling again.
- **Both are small.**

| Part                                | Ruby lines | Examples |
| ----------------------------------- | ---------: | -------: |
| rotp `lib/` and `bin/`              |        538 |       91 |
| devise-two-factor `lib/`            |        622 |        — |
| — authenticatable spec and examples |        197 |       17 |
| — backupable spec and examples      |        149 |       11 |

The shared examples ship in `lib/devise_two_factor/spec_helpers/` (257 lines), so
those lines are counted in both `lib/` and the last two rows.

**The pins are healthy.** Both suites pass on ruby 3.3.11 with Rails 8.1.4.1 and
Devise 5.0.4, the versions trails vendors: 91 and 28 examples, 0 failures.

## Design

Claims marked **Checked** were run on 2026-12-23: in Ruby against the real gems,
or in trails with a throwaway prototype of the model and strategy on SQLite,
PostgreSQL 17 and MariaDB 11. The prototype is not in any repo.

Upstream paths are relative to `vendor/devise-two-factor/v6.4.1/` and
`vendor/rotp/v6.4.0/`. Neither is vendored yet.

### 1. Sources and packages

| Source              | `libPath`               | `libEntryFile`             | `extraLibPaths`      | `testPath` |
| ------------------- | ----------------------- | -------------------------- | -------------------- | ---------- |
| `rotp`              | `lib/rotp`              | `lib/rotp.rb`              | —                    | `spec`     |
| `devise-two-factor` | `lib/devise_two_factor` | `lib/devise-two-factor.rb` | `["lib/generators"]` | `spec`     |

Neither gem is in Rails' `Gemfile.lock`, so this RFC is the pins' authority.

- `@blazetrails/rotp` depends on ruby-compat and, for `ERB::Util.url_encode`,
  on activesupport (`packages/activesupport/lib/core-ext/tse/util.ts:47`).
- `@blazetrails/devise-two-factor` depends on activesupport, devise, warden, rotp
  and ruby-compat. trailties (for the generator) and vitest (for the shared
  examples) are optional peers that the root entry does not import.

### 2. Every step of sign-in is awaited

A trails promise is truthy. If any step between the code check and Warden failed
to await, every user could sign in with a password alone.

**The existing chain awaits at every step.** No prerequisite story is needed.

| Step                                    | Where                                                              | Awaits                |
| --------------------------------------- | ------------------------------------------------------------------ | --------------------- |
| `Authenticatable#validate` (strategy)   | `packages/devise/lib/strategies/authenticatable.ts:61`             | yes, the block result |
| `valid_for_authentication?` (model)     | `packages/devise/lib/models/authenticatable.ts:205`                | returns the promise   |
| `Lockable#valid_for_authentication?`    | `packages/devise/lib/models/lockable.ts:191,196`                   | yes                   |
| `DatabaseAuthenticatable#authenticate!` | `packages/devise/lib/strategies/database-authenticatable.ts:23,27` | yes                   |
| `Warden::Strategies::Base#_run!`        | `packages/warden/lib/strategies/base.ts:35`                        | yes                   |
| `Warden::Proxy#_run_strategies_for`     | `packages/warden/lib/proxy.ts:309`, then `isHalted()` at 311       | yes                   |
| `Warden::Proxy#_perform_authentication` | `packages/warden/lib/proxy.ts:260`                                 | yes                   |

The new code adds six awaits of its own: the record lookup, `this.validate(...)`,
`super.authenticateBang()`, `validateAndConsumeOtpBang` (or
`invalidateOtpBackupCodeBang`), `consumeOtpBang` and `saveBang`.

**Checked:** dropping only the `await` before `this.validate(...)` lets a user in
with a password and no code, a wrong code or an empty code. The
`no-misused-promises` count in `parity:promises` reports that mistake; the tests
in § 9 are what prove it is absent.

Two more traps:

- If `super.authenticateBang()` is not awaited, `_halted = false` runs before
  `super` sets it, and the strategy order below breaks.
- An app that overrides `isValidForAuthentication` as `super(...) && x` gets a
  promise on the left. The README must say to await it.

### 3. The strategy

`strategies/two_factor_authenticatable.rb:5-32` ports line by line.

- `insert_at: 0` puts the module first in `Devise::ALL`, so its model module is
  included before Lockable and the rest and they can override it. It does **not**
  set strategy order. That comes from the generated
  `defaultStrategies({ scope: "user" }).unshift("twoFactorAuthenticatable")`.
  trails already has `insertAt` (`packages/devise/lib/devise.ts:412-427`), and
  `defaultStrategies` returns the stored array, so `unshift` works
  (`packages/warden/lib/config.ts:63-74`).
- `@halted = false` on failure lets the next strategy try. The backup-code
  strategy depends on it.
- `super` checks the password. It runs only after the code is accepted, so **a
  wrong password uses up a valid code**. Checked: the same code then fails with the
  right password. This is upstream's behavior and it fails closed; the port keeps
  it and tests it.
- **Paranoid mode.** The dummy hash runs only when no record was found. A known
  user with a bad code runs no bcrypt at all, so response time still tells a known
  email from an unknown one, and a right code from a wrong one. The port matches
  upstream. The closeout story drafts a report
  for the operator to send upstream.
- `params[scope]['otp_attempt']` is `params[scope]["otpAttempt"]`. `otp_attempt`
  is an `attr_accessor`, not a column, and trails camel-cases those:
  `rememberMe` is the precedent
  (`packages/devise/lib/strategies/authenticatable.ts:80`). Columns stay
  snake_case. A client still posting `otp_attempt` is treated as sending no code,
  so it is refused.
- A user who does not have `otp_required_for_login` signs in with a password
  alone. That is the gem's design.

### 4. Listing `databaseAuthenticatable` too turns two-factor off

Upstream's README calls this a security issue. The two-factor strategy fails
without halting, and the plain password strategy then succeeds. **Checked** in
trails: with both modules, no code, a wrong code, an empty code and a reused code
all sign in.

- The model contents trails generates list `databaseAuthenticatable`
  (`packages/devise/lib/generators/devise/orm-helpers.ts:21`), so every new app
  starts one edit away from this.
- The gem's generator removes the module with a regex that works on one line
  (`devise_two_factor_generator.rb:59`). It handles the default trails model. If an
  app has moved the name to a later line, it removes nothing and says nothing.

The port keeps upstream's behavior, states it at the top of the README, and
pins it with a test named for the bypass. Whether trails should also say something
is Open question 2.

Other ways in that never ask for a code, all documented in the README:

- `signInAfterResetPassword`, which defaults to `true`
  (`packages/devise/lib/devise.ts:281`). Upstream's README says to turn it off.
- Rememberable cookies, omniauth, magic links and invitation acceptance.

HTTP Basic sign-in alone is refused for a user who needs a code: the code is read
only from the request params.

### 5. One code, two sign-ins

`validate_and_consume_otp!` reads `consumed_timestep`, checks the code, then saves.
Nothing locks the row, so two requests that both read before either saves are both
accepted.

| Run                                                              | Both accepted |
| ---------------------------------------------------------------- | ------------: |
| Ruby, two copies loaded before either saves                      |      20 of 20 |
| Ruby, two threads each doing find and validate                   |      0 of 100 |
| trails, two concurrent find-and-validate calls, on each database |      50 of 50 |
| trails, the same calls inside `withLock`, on each database       |       0 of 10 |

So the race is upstream's, but **awaiting makes it far easier to hit**: in Ruby the
gap is a few milliseconds on separate threads, while one Node process switches to
the other request at every query.

Backup codes are worse. Two requests with **different** codes each save their own
copy of the list, and the later save puts the other's spent code back. Checked in
Ruby: a used backup code worked again.

An attacker needs the password and a live code at the same moment, as in a
real-time phishing proxy. RFC 6238 § 5.2 says a verifier must not accept a second
use of a code. This is Open question 1.

The `withLock` run shared one connection between both callers, so it does not prove
the row lock itself. `devise-two-factor-single-use-under-concurrency` must prove it
on two connections.

### 6. The secret

- `encrypts :otp_secret, **options` runs in the module's `included` block. The
  same call works in trails: `devise()` applies the class's options before it
  includes the module (`packages/devise/lib/models.ts:106-118`).
- **Timing.** `Devise.otpEncryptedAttributeOptions` is read when the model class is
  defined, and set in `config/initializers/devise.ts`. Initializers run first
  (`load_config_initializers`, `packages/trailties/lib/engine.ts:557`; then
  `setup_main_autoloader`, `packages/trailties/lib/application/finisher.ts:99`). The
  encryption keys are read later, on first use, as in Rails.
- **The reader.** The module overrides `otp_secret` to fall back to
  `legacyOtpSecret()`. In trails that is a getter over a generated attribute, so it
  must keep the setter. Checked: an override of the getter leaves assignment and
  dirty tracking working.
- `legacyOtpSecret()` returns `null`. It exists for apps upgrading from 4.x, who
  override it. `otpSecretEncryptionKey` is a config accessor that only those
  overrides read. Both port as they are; the `attr_encrypted` recipe in
  `UPGRADING.md` does not.
- **Rails rows.** Checked in both directions: trails reads an `otp_secret` that
  Rails 8.1.4.1 wrote, and Rails reads one that trails wrote, given the same keys
  and SHA-256. An app from before Rails 7.1 used SHA-1 and has to set
  `hashDigestClass`, as it would in Rails.
- **Leaks.** `user.toJSON()` includes the decrypted `otp_secret`,
  `consumed_timestep` and `otp_backup_codes`, in Rails and in trails: Devise's list
  of attributes to hide does not have them
  (`packages/devise/lib/models/authenticatable.ts:75`). Matched and documented
  (Open question 5). New trails apps already filter `otp` from logs and `inspect`
  (`packages/trailties/lib/generators/trails/app/templates/config/application.ts.tt:48`).
- **Keys.** Upstream's setup starts with `rails db:encryption:init`. trails has no
  such task: `packages/activerecord/lib/trailties/databases.ts` lacks the
  `encryption` namespace of
  `vendor/rails/v8.1.4.1/activerecord/lib/active_record/railties/databases.rake:521`.
  `activerecord-db-encryption-init-task` adds it.

### 7. Backup codes

- Codes are stored as bcrypt hashes with the class's pepper. `Devise.Encryptor` is
  synchronous (`packages/devise/lib/encryptor.ts`), so there is no promise to
  forget.
- PostgreSQL uses a string array column. SQLite and MariaDB use a text column with
  `serialize("otp_backup_codes", { type: Array, coder: JSON })`. Upstream's README
  still shows `serialize :otp_backup_codes, Array`, which raises on Rails 8.1. Ours
  shows the working form.
- `codes.delete(code)` changes the array in place and assigns it back. Checked: the
  change is seen and saved on all three databases, because both types compare with
  the raw database value
  (`packages/activerecord/lib/type/serialized.ts:70`,
  `packages/activerecord/lib/connection-adapters/postgresql/oid/array.ts:121`).
- `Array#delete` removes **every** equal element, not the first.
- With both strategies on and Lockable, one failed sign-in counts as two attempts,
  and signing in with a backup code first counts one failure. Upstream does the
  same. The README says so, because it halves `maximumAttempts`.

### 8. rotp

- **HMAC is synchronous.** `OpenSSL.HMAC.digest` in ruby-compat
  (`packages/ruby-compat/lib/openssl.ts:1143`) takes byte arrays for key and data
  and returns bytes. No method in this package returns a promise.
- **Secrets are bytes.** `Base32.decode` returns a `Uint8Array`, never a string.
- **Counters above 2^32.** `int_to_bytestring` shifts right by 8. JS bitwise
  operators cut a number to 32 bits, so the port divides instead. Dynamic
  truncation masks the top bit and Base32 reads only low bits, so both are safe.
  Upstream has no test above 2^32; the port adds HOTP values computed with the gem.
- **Integer division.** `timecode` is `Math.floor(time / interval)`.
- **`verify` returns a value, not a boolean.** TOTP returns the matching time and
  HOTP the matching counter, or `null`. `hotp.verify(code, 0)` returns `0`, which is
  false in JS. The port and its README compare with `!= null`. `if after` is also
  true for `0` in Ruby.
- **Constant-time compare.** Ported as written, over UTF-8 bytes: unequal lengths
  return early, equal lengths read every byte.
- **A non-String code raises `ArgumentError`**, so a number that lost its leading
  zeros is never silently wrong.
- **`verify` overrides a private method with other arguments.** Ruby allows it;
  `docs/porting/override-arity.md` in trails has the settled form.
- **Test vectors.** Upstream covers all ten HOTP values of RFC 4226 Appendix D,
  and three TOTP times in six digits. The port adds the full RFC 6238 Appendix B
  table: six times in eight digits for each of SHA-1, SHA-256 and SHA-512. Those
  counters all fit in 32 bits, so the large-counter tests above are separate.
- **The CLI is in scope.** `cli.rb`, `arguments.rb` and `bin/rotp` are 158 lines
  with 19 of the 91 examples, and `OptionParser` is already in ruby-compat.

### 9. Required sign-in tests

Upstream tests neither strategy. The strategy stories test them through a real
Devise app, on all three databases. The gem ships no such app, so
`devise-two-factor-test-app` builds a small one. For a user who needs a code, each of these
**must fail to sign in** with the right password:

- no code, an empty code, a blank code
- a wrong code
- a code already used, including by a sign-in that then failed on the password
- an expired code, and one from beyond the allowed drift
- an array, object or number in place of a string

And these must hold:

- the right password with a valid code signs in; a wrong password with a valid code
  does not
- the tests fail when any one of the six awaits in § 2 is removed. The PR body lists
  each await and the test that caught it.

### 10. Generator, shared examples, demo

- **Generator.** `devise-two-factor` creates the migration, adds the Warden block to
  `config/initializers/devise.ts` and edits the model. The `attr_accessible` arm
  ports as a check that is always false: trails has strong parameters.
- **Shared examples.** The gem ships its RSpec shared examples so an app can test
  its own user model. They port as functions exported from
  `@blazetrails/devise-two-factor/spec-helpers` that open a Vitest `describe`,
  following flipper's shared adapter tests (RFC 0407). `parity:test` reads shared
  examples only from files that match its test globs, and these are in `lib/`, so
  `parity-credits-shared-examples-shipped-in-lib` comes first.
- **Required fields.** `required_fields` ports as `requiredFields`, which
  `Devise.Models.checkFieldsBang` reads.
- **Demo.** `demo/` holds only links to two other repositories. There is nothing to
  port.

## Non-goals

- **Enrolment screens, the QR code page and a two-step sign-in page.** The gem
  leaves them to the app, and so does this port. See Open question 4.
- **Reading `attr_encrypted` columns** (devise-two-factor 4.x). The hook for it is
  ported; the cipher is not.
- **WebAuthn and passkeys.** Other gems.
- **SimpleCov and Bundler setup** in the two `spec_helper.rb` files: CI tooling
  for the gems.

## Alternatives considered

- **Use an npm TOTP library.** Rejected: apps call `ROTP::TOTP` directly for
  provisioning URIs and tests, and it would remove 91 checkable examples.
- **Put rotp inside devise-two-factor.** Rejected: rotp is a gem of its own with
  more users than devise-two-factor.
- **Make rotp async on WebCrypto.** Rejected: every caller would gain a promise that
  is truthy when not awaited.
- **Accept `otp_attempt` as well as `otpAttempt`.** Rejected: two names for one
  security input, and no other trails parameter does this.

## Rollout

The **smallest useful slice** is the eight stories marked with a star: a Devise
user with `otp_required_for_login` who can sign in only with the right password and
a valid, unused code. Beyond TOTP, the
model and the strategy, it needs the provisioning URI, because the model's own
examples test it; the parity change that credits those examples; and an app to sign
in to.

| Phase | Story                                             | Scope                                        | est-loc | Examples |
| ----: | ------------------------------------------------- | -------------------------------------------- | ------: | -------: |
|     1 | ★ `rotp-package-setup`                            | Pin, package, version, `Base32`              |     350 |        9 |
|     1 | ★ `parity-credits-shared-examples-shipped-in-lib` | parity: § 10                                 |     120 |        — |
|     1 | `activerecord-db-encryption-init-task`            | activerecord: § 6                            |     100 |        — |
|     2 | ★ `rotp-totp`                                     | `OTP`, `TOTP`                                |     550 |       22 |
|     2 | ★ `devise-two-factor-package-setup`               | Pin, package, config, module list            |     300 |        — |
|     3 | ★ `rotp-hotp-and-provisioning-uri`                | `HOTP`, `OTP::URI`                           |     550 |       41 |
|     4 | ★ `devise-two-factor-authenticatable-model`       | Model and its shared examples                |     450 |       17 |
|     4 | `rotp-cli`                                        | `CLI`, `Arguments`, `bin/rotp`               |     400 |       19 |
|     5 | ★ `devise-two-factor-test-app`                    | A Devise app to sign in to, § 9              |     350 |        — |
|     6 | ★ `devise-two-factor-authenticatable-strategy`    | Strategy and the § 9 tests                   |     550 |        — |
|     7 | `devise-two-factor-backupable`                    | Backup-code model, strategy, shared examples |     550 |       11 |
|     7 | `devise-two-factor-generator`                     | § 10                                         |     300 |        — |
|     8 | `devise-two-factor-reads-rows-written-by-rails`   | § 6, both directions                         |     150 |        — |
|     8 | `devise-two-factor-single-use-under-concurrency`  | § 5, if Open question 1 is answered "lock"   |     200 |        — |
|     9 | `devise-two-factor-parity-closeout`               | README, generated app, final parity          |     200 |        — |

Phases follow `deps`; stories in one phase can run at the same time. If Open question 1
is answered "match upstream" or Open question 3 "no", close that story and drop it
from the closeout story's `deps`.

## Verification

- `pnpm parity:api --package rotp` and `--package devise-two-factor` at 100%, with
  no `unportedFiles` row.
- `pnpm parity:test` at 91 of 91 and 28 of 28, with no skips.
- The § 9 sign-in tests pass on SQLite, PostgreSQL and MariaDB.
- `parity:promises` counts zero for both packages.
- In a real trails app set up by the generator, a user with
  `otp_required_for_login` cannot sign in without a valid code.

## Open questions

1. **Should trails close the race in § 5, or match upstream?** Recommendation:
   **close it**, by running the check and the save inside `withLock` when the record
   has that method. The cost is one `SELECT … FOR UPDATE` and a transaction per
   attempt with a code, and a deviation from upstream that needs a receipt. It also
   fixes the returning backup code. SQLite has no row locks, but trails opens its
   transactions as `IMMEDIATE`, which should serialize them; the story proves it. A
   conditional `UPDATE` is cheaper but cannot protect the backup-code list. If the
   answer is "match upstream", close
   `devise-two-factor-single-use-under-concurrency` and document the race. Whether
   and how to tell upstream is also the operator's call; this repository is public.
2. **What should happen when a model lists both `databaseAuthenticatable` and
   `twoFactorAuthenticatable`?** Upstream allows it and warns only in the README.
   Recommendation: **keep the behavior and have the generator print a warning** when
   the model still names `databaseAuthenticatable` after its edit. Raising from
   `devise()` would be safer, but it would break a working Rails app during its move
   to trails.
3. **Port the rotp CLI?** Recommendation: **yes**. It is 158 lines, 19 examples, and
   nothing it needs is missing. Leaving it out saves about 400 estimated lines and
   puts both rotp parity targets below 100%.
4. **Add two-factor enrolment to an example app or a guide?** The gem ships no
   screens, so a new user has to work out the QR code and confirmation steps alone.
   Recommendation: **a guide, in a separate story after this RFC**. rqrcode is already
   ported.
5. **Hide the two-factor columns from JSON?** `toJSON()` exposes the decrypted
   secret, as in Rails. Recommendation: **match upstream and document it**. Hiding
   them would be safer, but an app that reads them from `as_json` would break
   silently.

## Changelog

- 2026-12-23: initial RFC
