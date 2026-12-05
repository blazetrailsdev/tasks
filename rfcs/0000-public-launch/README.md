---
rfc: "0000-public-launch"
title: "Public launch: Rails 8.1 parity, a launch-ready website, playground and OpenAPI, and the announcement"
status: draft
created: 2026-12-03
updated: 2026-12-03
owner: "@deanmarano"
packages:
  - website
  - examples
  - trails-tsc
  - trailties
  - activerecord
  - activesupport
  - actionpack
  - parity
  - actioncable
  - actionmailbox
  - actionmailer
  - actiontext
  - actionview
  - activejob
  - activemodel
  - activestorage
  - addressable
  - arel
  - date
  - geared-pagination
  - globalid
  - i18n
  - jbuilder
  - listen
  - mail
  - msgpack
  - mysql2
  - nokogiri
  - pg
  - rack
  - rackup
  - rake
  - ruby-compat
  - scripts
  - solid-cable
  - solid-cache
  - solid-queue
  - sqlite3
  - stimulus
  - thor
  - tsc-core
  - tse-compiler
  - turbo
  - tzinfo
  - vite-assets
  - vite-trails
  - vitest-matchers
  - web-push
  - zeitwerk
  - image-processing
clusters:
  - parity
  - surfaces
  - release
  - announce
  - packaging
related-rfcs:
  - "0191-rails-8-0-5-1-upgrade-workflow"
  - "0261-typed-json-openapi"
  - "0270-browser-app-images"
  - "0248-trailties-parity-100"
  - "0264-trails-typecheck-through-bin-trails"
  - "0061-ci-failures"
  - "0231-tzinfo-to-parity"
  - "0271-request-path-performance-second-profile"
  - "0273-devise-gem-port"
  - "0262-campfire-port"
---

<!-- Unnumbered until merge -->

# RFC — Public launch

## Summary

Launch trails publicly: a faithful TypeScript port of Rails, at the **latest
Rails release**, with a website, a browser playground and a generated OpenAPI
document good enough that a stranger arriving from Hacker News can try it in
one click and read the honest state of every package. This RFC defines the
launch bar, sorts every open RFC into "before launch" and "after launch", owns
the handful of launch-only stories, and carries draft copy for Hacker News,
Reddit and a dean.is blog post.

## Motivation

The port is already far along. Figures from the README parity snapshot
(last edited 2026-12-01):

| Measure                                    | Value                 |
| ------------------------------------------ | --------------------- |
| Data layer (AR + ActiveModel + Arel) tests | 10716 / 10741 (99.8%) |
| Data layer methods                         | 8859 / 8864 (99.9%)   |
| All Rails methods, every package           | 26987 / 28857 (93.5%) |
| All Rails tests, every package             | 29100 / 33891 (85.9%) |

That snapshot is hand-maintained and **already stale**. Re-measured with
`pnpm parity:test --package <pkg>` on 2026-12-03: actiontext is 115 / 115
(100%; README says 23 / 116), trailties 2000 / 2301 (86.9%; README says
28.1%), tzinfo 478 / 1176 (40.6%; README says 5.2%), nokogiri 234 / 373 (62.7%; README
says 27.4%), msgpack 348 / 348 (100%; README says 44.1%). A launch post quoting
the README would understate the port, and a reader checking the numbers
would find them wrong. Bar item 2 makes the table generated.

But the source of truth is `v8.0.5.2`, and the 8.0 line is at the end of its
maintenance window. The highest Rails tag on 2026-12-03 is **`v8.1.4.1`**
(`git ls-remote --tags https://github.com/rails/rails.git 'v8.*'`; no `v8.2*`
tag exists). Launching on 8.0 invites the first comment being "it's a version
behind". RFC 0191 § 8 measured the 8.1 bump from 8.0.2: 728 drifted and 125
stale pins in 288 files, 1,239 tests added, 13 gates red at the flip. That is
the largest single piece of pre-launch work and it is not yet an RFC.

## Design

### 1. The launch bar

Launch happens when all of these hold on `main`:

1. **Rails parity at the latest release.** `vendor/rails` is at the highest
   8.1 tag (re-resolved on the day; `v8.1.4.1` today), the bump ledger
   (`packages/parity/lib/bump-ledger/rails.json`) is empty, and the data layer
   is back at ≥ 99.5% methods and tests. Every other package is at or above
   its `v8.0.5.2` figure as captured by `launch-capture-8-0-5-2-parity-baseline`
   (not the hand-maintained README).
2. **Website.** RFC 0247 (closed) already shipped the getting-started guide
   (`website-getting-started-guide`), the landing walkthrough and docs pages
   for 54 packages. What is left: that guide timed at under five minutes from
   the published tarballs, the parity table generated from the parity outputs
   (site and README), a "what does not port" page in plain words, and the
   package pages checked against the publish list; and every guide checked
   against main, since several say "not ported" of things that have since
   shipped (`launch-docs-accuracy-pass`); an API reference for every
   published package, where today typedoc covers six
   (`launch-api-reference-all-packages`); all nine examples listed and built
   in CI, where today the site lists three and CI builds one
   (`launch-examples-built-and-listed`); and issue templates, a code of
   conduct and an outsider's contributing guide (`launch-community-files`).
3. **Playground.** `/playground/` boots Bookshelf in Chromium, Firefox and
   WebKit, `playground:smoke` runs in CI on all three, an app can be shared by
   URL (RFC 0270's fork/export), and the cold boot on a mid-range laptop is
   measured and stated on the page.
4. **OpenAPI.** RFC 0261 and both its follow-ons
   (`api-docs-in-rails-info`, `typed-fetch-helpers-for-stimulus`) are done.
   What is left: Bookshelf serves its generated document at a stable path, and
   the website links it.
5. **Packages.** Every package the website lists is published to npm at one
   coordinated version, installs cleanly into an empty directory, and
   `trails new` → `scaffold` → `db:migrate` → request works on SQLite,
   PostgreSQL and MariaDB from the published tarballs, not the workspace.
   npm's `latest` tag points at the launch version: on 2026-12-04 it still
   points at `0.1.0-alpha0.1` while `alpha` is at `0.1.0-alpha0.7`, so a plain
   `npm install @blazetrails/trails` gets the oldest alpha (RFC 0100's
   `release-dist-tag-matches-readme`).
6. **No red.** RFC 0061 (CI failures) has no open story at p1.
7. **Request path.** Every RFC 0271 story is done or closed, and the
   request-path benchmark it profiles is re-run with no hot spot from its
   2026-12-02 profile above 5% of a request.

8. **Campfire in the playground, shared peer to peer.** The faithful port
   of Campfire (RFC 0262, with Action Cable and Turbo) is a playground
   template. A visitor boots it in their own tab, clicks Share, and a friend
   on another network chats with them in real time: Turbo Streams, typing
   indicators and presence over Action Cable, carried tab to tab over WebRTC.
   No server of ours holds a message. Signaling is a Cloudflare Worker and
   the relay fallback is Cloudflare's managed TURN (RFC 0270,
   `share-a-running-app-view-peer-to-peer`). There is no hosted public
   instance, so there is nothing to moderate.

9. **Package readiness.** Every published package passes the checklist in
   § 4, enforced by a CI gate in trails (`launch-package-readiness-gate`).

Only these nine items gate launch. The "should finish" tier in § 2 does not.

### 2. Triage of every open RFC (2026-12-03)

Counts are open stories (`draft`, `ready`, `claimed`, `in-progress`,
`blocked`), counted from the story files on `main` on 2026-12-03.

**Must finish before launch (blocking):**

| RFC                                     | Why                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 0191 Rails 8.0.5.2 upgrade workflow (3) | Its last story, `write-the-retrospective-and-scope-the-rails-8-1-upgrade`, writes the 8.1 RFC. Everything in bar item 1 waits on it.                                                                                                                                                                                                                                                                                                                                                                                                                     |
| _Rails 8.1 upgrade_ (not yet written)   | Bar item 1. Story `launch-rails-8-1-upgrade-landed` here tracks it.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| 0270 Browser app images (7)             | Bar items 3 and 8: sharing, the Firefox OPFS smoke, `tab-action-cable-transport` and `share-a-running-app-view-peer-to-peer`.                                                                                                                                                                                                                                                                                                                                                                                                                            |
| 0061 CI failures (22)                   | Bar item 6: p1 stories only.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| 0271 Request-path performance (14)      | Bar item 7: a launch draws benchmarks, so the measured hot spots go before someone else measures them.                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| 0262 Campfire port (trails#10888)       | Bar item 8. Most of it is written in draft trails#10888, landing piece by piece: the gems and framework fixes are on `main` (trails#10921, #10929, #11021, #11023, #11039), and the app (models, controllers, channels, 89 views, JavaScript, stylesheets) is written and type-checks. Left on 2026-12-03: 23 of 34 controller test files, the channel, helper, lib, integration and system tests, Lexxy's gem tests, the WAL checkpoint job, and a first boot under `bin/trails server`. The 25 open story rows track that PR, not 25 unstarted pieces. |

**Should finish before launch (the gaps a reader will see first in the table; these do not gate launch):**

| RFC                                       | Why                                                                                                      |
| ----------------------------------------- | -------------------------------------------------------------------------------------------------------- |
| 0248 trailties 100% (36)                  | trailties tests are 86.9% (2026-12-03), and `trails new`, the first thing a visitor runs, lives there.   |
| 0264 Type checking through bin/trails (8) | The typed-models story is the headline differentiator over every other Node framework.                   |
| 0231 tzinfo to parity (11)                | tzinfo at 40.6% tests is the lowest runtime dependency row; time-zone bugs are what a launch shakes out. |

**After launch (does not affect the bar):** the standing convergence buckets
(0123, 0141, 0142, 0154, 0158, 0189) and the tooling RFCs (0025, 0082, 0097,
0125, 0127, 0156, 0185, 0206, 0272) keep running; trailmap and fleet tooling
(0136, 0143, 0200, 0210, 0232, 0233) and repo process (0091, 0253) are
internal; 0199 (Nokogiri / html-sanitizer) is a dependency gem whose ported
surface already carries actiontext to 100% of its tests; new gem ports (0220 warden, 0273 devise, 0250 web-console,
0265 Azure, 0268 jwt, 0195 msgpack rig) and the editor plugin
(0035) and app-parity tool (0263) are good second-week announcements, not
launch requirements. 0266 / 0267 (ruby-compat carrier and dispatch cost) are
after launch unless 0271's profile names them.

Devise (0273, with warden 0220) is the one judgement call: "how do I log
users in" is the second question on any Rails-alternative thread. See Open
question 2.

### 3. Launch sequence

1. Merge this RFC; activate it with 0191's last story.
2. Land the 8.1 RFC and its burn-down, and in parallel finish landing the
   Campfire port (RFC 0262, trails#10888) (the long pole: by RFC 0191 § 8, the 8.0.5.1 bump
   was a fifth of 8.1's drifted pins, 141 vs 728, and a tenth of its added
   tests, 112 vs 1,239).
3. In parallel with step 2: the website, playground, OpenAPI and packaging
   stories here, none of which waits on 8.1.
4. Dry run: a fresh machine, the website's getting-started page only,
   timed. Fix what breaks.
5. Publish npm packages; tag the release.
6. Publish the dean.is post, then post (§ 5), Tuesday–Thursday, 08:00–10:00 US Eastern, HN first, Reddit two
   hours later.
   The owner stays on the threads for the first six hours.

### 4. Package readiness checklist

Measured on 2026-12-03 over the 71 packages without `"private": true`
(`browser-runtime`, `parity` and `website` are private):

| Item                                  | Today                                                                 |
| ------------------------------------- | --------------------------------------------------------------------- |
| `README.md`                           | 16 / 71                                                               |
| `LICENSE`                             | 12 / 71                                                               |
| `LICENSE` carries the upstream notice | 1 / 71 (rack-cors); `actionpack/LICENSE` names only trails, not Rails |
| `AGENTS.md`                           | 0 / 71                                                                |
| `SECURITY.md`                         | 0 / 71 (none at the root either)                                      |

Every published package must have:

1. **`README.md`, rewritten from scratch to one template.** The sections are:
   - what it is, and the Rails file or gem it ports, with the vendored version
   - install
   - a minimal example
   - its parity row, generated from the parity outputs
   - what does not port, linking the website page
   - the licence

   The existing READMEs are replaced, not edited.

2. **Upstream licences respected, term by term.** The goal (owner,
   2026-12-03) is to honour each upstream licence, not only to add a notice. A
   port is a translation of its upstream source, so each package carries its
   upstream's terms, whatever repo it lives in. What each licence asks of a
   port:

   | Licence              | Packages                                                        | What it requires of trails                                                                                                                                                                 |
   | -------------------- | --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
   | MIT                  | Rails and most gems, Campfire, Writebook                        | The upstream copyright and permission notice in every copy of a substantial portion: the package `LICENSE`, and the repo for ported tests                                                  |
   | Apache-2.0           | `addressable`, `msgpack`, marcel's Tika data (`APACHE-LICENSE`) | A copy of the licence; the upstream `NOTICE` file if it has one; and a prominent statement in each modified file that it was changed, which the port's header line ("Ported from …") gives |
   | BSD-2-Clause         | `pg`                                                            | The notice in source and in the distributed package                                                                                                                                        |
   | BSD-3-Clause         | `sqlite3`                                                       | As BSD-2, and no use of the upstream authors' names to endorse trails                                                                                                                      |
   | Ruby or BSD-2-Clause | `date`, `net-smtp`, `ruby-compat` (MRI, racc)                   | Taken under BSD-2-Clause; the notice as for `pg`                                                                                                                                           |

   Each package's `LICENSE` carries the trails notice plus its upstream
   notice and licence text (Rails' for the framework packages), and its
   `package.json` `license` is the matching SPDX expression.

   The same applies beyond the ported code:
   - data files trails copies: mail's `unicode_tables.dat` (Unicode
     licence), the tz data, mime-types-data
   - third-party files inside the example apps: Campfire's
     `vendor/javascript` (highlight.js is BSD-3-Clause) and Writebook's
   - npm dependencies the packages bundle or require, such as wasm-vips,
     which carries libvips under LGPL-2.1, and libxml2-wasm

   `nokogiri` carries `LICENSE-DEPENDENCIES.md` for the libxml2 it binds.
   Trademarks are separate from copyright: no package or page implies
   endorsement by Rails, 37signals or any gem author, and "Rails" and the
   Rails logo are used only as Rails' trademark policy allows.

3. **`AGENTS.md`, for developing trails.** The 21 `CLAUDE.md` files become
   `AGENTS.md`, the cross-tool name (Codex, Copilot and Cursor read it). Each
   directory keeps a one-line `CLAUDE.md` holding `@AGENTS.md`, because Claude
   Code loads `CLAUDE.md` and follows that import. The root file keeps only
   repo-wide rules, and each package-specific ruling moves to its package's
   `AGENTS.md`. Every published package gets one: at least where its Rails
   source is vendored, how to run its tests, and its own rulings. These files
   are for contributors and are not shipped to npm.
4. **`SECURITY.md`.** The root file is the policy:
   - GitHub private vulnerability reporting
   - the supported versions
   - the response time
   - how an upstream advisory (a Rails or gem GHSA) is checked against its
     ported counterpart

   Each package's file is short, links the root policy, and names the
   upstream advisory feed it follows.

5. **`package.json` metadata:** `license`, `repository` (with `directory`),
   `homepage` (its blazetrails.dev package page), `bugs`, and `description`.

### 5. Announcement drafts

Final copy is stories `launch-announcement-copy` and `launch-dean-is-post`: numbers below are refreshed
on the day from the parity outputs, never typed by hand. Posts are sent by
the owner from their own accounts.

#### Hacker News (Show HN)

> **Show HN: Trails – a line-by-line TypeScript port of Rails 8.1**
>
> Trails is Rails, ported to TypeScript method by method: ActiveRecord, Arel,
> ActionPack, ActionView, ActiveJob, ActionCable, ActionMailer,
> ActiveStorage, railties and the gems they depend on (rack, thor, mail,
> i18n, zeitwerk…). The goal is not "inspired by Rails". It is that a Rails
> developer reading the source recognises the same method, with the same
> name, the same branches and the same error messages.
>
> We measure that instead of claiming it. Every Ruby method in the vendored
> Rails 8.1.x tree is matched to its TypeScript counterpart, and every Rails
> test case to a ported test of the same name. Today the data layer is at
> 99.x% of Rails' methods and 99.x% of its tests; across every package it is
> XX% of methods and XX% of tests. The table, and a page listing what can't
> be ported and why (Ruby's mutable strings, runtime method visibility,
> `fork`), are on the site.
>
> Things that fell out of doing it this way:
>
> - Models need no attribute declarations: the type checker reads
>   `db/schema.ts`, the way `db:migrate` dumps it.
> - `render json:` is typed, and an OpenAPI document is generated from those
>   types.
> - The whole framework runs in a browser tab on SQLite/WASM. The playground
>   boots a full app, with migrations, a console and the Rails log, with no
>   server: (playground link)
> - 37signals' Campfire, ported line by line, runs in that tab too. Click
>   Share and a friend can chat with you in it in real time: Action Cable
>   and Turbo Streams carried browser to browser over WebRTC, with no server
>   in between.
> - It runs on SQLite, PostgreSQL and MariaDB, on Node, in a Cloudflare
>   Worker, on Lambda and in Electron.
>
> It is MIT licensed. I would love to hear from Rails people about where it
> doesn't feel like Rails, and from TypeScript people about where it doesn't
> feel like TypeScript.
>
> Site: <https://blazetrails.dev> · Code: <https://github.com/blazetrailsdev/trails>

#### Reddit

Post to r/rails first (the audience that can judge fidelity), then
r/typescript and r/node with the second variant two hours later. Not
r/programming on day one.

> **r/rails — I ported Rails 8.1 to TypeScript, method by method, and
> measured how close it is**
>
> For the last year I've been porting Rails to TypeScript with one rule:
> if a Rails dev can't recognise it as the same method, it's a bug. Same
> names, same branches, same error messages, same tests: we port Rails' own
> test suite and count how many of its test cases pass.
>
> Current numbers against Rails 8.1.x: ActiveRecord XX% of tests, the data
> layer as a whole 99.x%, everything XX%. What's not there yet, and what
> can't be (mutable strings, runtime `private`), is listed on the site,
> because you'll find it anyway.
>
> You can try a full app in your browser, no install: (playground link).
> Pick the Campfire template there (37signals' chat app, ported line by
> line), click Share, and chat with a friend in it, browser to browser.
>
> What I'd most like from this sub: open something you know well
> (`has_many :through`, `ActionController::Parameters`, Zeitwerk) and tell me
> where it reads wrong.

Second variant:

> **r/typescript / r/node variant — Rails' full stack in TypeScript, with
> models typed from your schema and OpenAPI from your `render json:`**
>
> (Lead with schema-typed models, the typed JSON → OpenAPI path and the
> in-browser playground; mention the Rails-test parity numbers second.)

#### dean.is blog post

The long form, published the same morning, linked from the HN post's first
comment. Working title and outline; final prose is `launch-dean-is-post`.

> **Porting Rails to TypeScript, one method at a time**
>
> 1. _Why a port, not a framework inspired by Rails._ Every "Rails for JS"
>    copied the surface and reinvented the inside, so the inside behaved
>    differently. The only way to get Rails' behaviour is Rails' code.
> 2. _The rule._ Same names, same branches, same errors, same tests. A
>    worked example: one ActiveRecord method next to its Ruby source.
> 3. _Measuring fidelity._ How `parity:api` and `parity:test` match every
>    Ruby method and every Rails test, the ratchets that only shrink, and
>    why "documented deviation is debt". The table, as of launch day.
> 4. _What TypeScript can't do._ Mutable strings, runtime `private`,
>    `inherited`, `fork`: the ratified limits, and the workarounds for
>    everything that turned out not to be a limit (async `initialize` as
>    `static new`, module `super` inlined into constructors).
> 5. _How it was built._ A large share of the porting was done by AI coding
>    agents working from a task database against those gates. What worked,
>    what the gates had to catch, and why fidelity rules made agent work
>    reviewable.
> 6. _What you get that Rails doesn't have._ Schema-typed models, typed
>    `render json:` to OpenAPI, the whole stack in a browser tab.
> 7. _What's next._ Devise, the gaps in the table, and how to help.

## Non-goals

- Porting anything in this RFC. Parity work stays in the 8.1 RFC and the
  package buckets; this RFC only owns launch-only stories.
- Paid promotion, a launch video, or Product Hunt.
- 100% everywhere. The bar is "latest Rails, honest table", not zero gaps.

## Alternatives considered

- **Launch on 8.0.5.2 now, upgrade after.** Faster by the length of the 8.1
  burn-down, but "a version behind" becomes the top comment and 8.0 leaves
  security support soon. Rejected.
- **Wait for 100% on every package.** trailties, tzinfo and nokogiri alone
  are months; the parity table already tells the truth about them.
  Rejected.

## Rollout

Package readiness is its own line, independent of the others:
`launch-package-readiness-gate` lands first, red only in report mode, and
`launch-readme-template-and-root` fixes the README shape; the four README
batches, `launch-license-notices`, `launch-security-policy`,
`launch-agents-md-rename` then `launch-agents-md-distribute` run in parallel, and the gate turns blocking.

`launch-capture-8-0-5-2-parity-baseline` first, before the 8.1 flip. Then
three lines in parallel: `launch-rails-8-1-upgrade-landed` (tracks the 8.1 RFC),
and `launch-website-getting-started-and-limits`, `launch-docs-accuracy-pass`,
`launch-api-reference-all-packages`, `launch-examples-built-and-listed`,
`launch-community-files`,
`launch-playground-three-browser-ci`, `launch-openapi-on-bookshelf`,
`launch-npm-publish-dry-run`; and the Campfire line, RFC 0262 and RFC
0270's `tab-action-cable-transport` and
`share-a-running-app-view-peer-to-peer`, then
`launch-campfire-in-the-playground`. All three lines join at
`launch-fresh-machine-dry-run`, then `launch-dean-is-post`, then
`launch-announcement-copy`. The story `deps` encode exactly this.

## Verification

The bar in § 1, each item checked in `launch-fresh-machine-dry-run` and
recorded in that story's PR.

## Open questions

1. **8.1.4.1 or whatever is newest on the day?** Recommendation: freeze the
   target when the 8.1 RFC is written, and take a later 8.1 patch only if it
   is a security release.
2. **Is devise (0273 + warden 0220) a launch requirement?** Recommendation:
   no, but have it in progress and say so in the post; authentication is the
   first question asked.
3. **Version number.** Recommendation: `1.0.0-rc.1` for the launch, matching
   that the API is Rails' and therefore stable, while signalling gaps remain.
4. **Campfire's name in the playground.** Campfire is MIT licensed; its name
   and artwork are 37signals'. Recommendation: the template is listed as
   "Campfire (37signals, ported to trails)", as Writebook already is in
   `examples/electron-writebook`, credits `basecamp/once-campfire` and its
   licence, and adds no 37signals branding beyond what the MIT source
   contains. No hosted instance carries the name.

5. **How the non-MIT terms are expressed.** Decided (owner, 2026-12-04):
   trails is MIT, as Rails is. "trails" means the framework packages that
   port `rails/rails` and trails' own tooling; each is MIT, and its `LICENSE`
   carries Rails' MIT notice beside the trails one. The ports of separate gems
   and of Ruby itself (`ruby-compat`, `date`, `net-smtp`, `marcel`,
   `msgpack`, `addressable`, `pg`, `sqlite3`) are dependencies of trails,
   each published under its upstream's licence and SPDX expression, as a
   Rails app depends on Ruby and the `pg` gem. A root `LICENSES.md` and the
   website state this split, with a per-package table. No files move and no
   repo is split: obligations attach to the package, not the repo. Clean-room
   rewrites to make a dependency MIT were rejected, because they contradict
   how the ports are built. Get a lawyer to review the split and the audit
   once before publishing.

## Changelog

- 2026-12-03: drafted.
- 2026-12-03: review fixes: open-story counts recounted; 0247 and 0261
  work referenced; bar item 7 for 0271; long-pole ratio from 0191 § 8;
  8.0.5.2 baseline capture story; deps match the rollout.
- 2026-12-03: re-measured stale README rows (actiontext is 100%, not a
  preview); 0199 moved after launch; dean.is post added.
- 2026-12-03: a live Campfire on AWS is bar item 8; 0262 moves to
  must-finish.
- 2026-12-03: the hosted demo is named Firepit (Open question 4).
- 2026-12-03: the hosted Campfire (and the Firepit name) is scrapped. Bar
  item 8 is Campfire in the playground, shared peer to peer over WebRTC
  with Cloudflare signaling and managed TURN; Action Cable runs in the tab
  through RFC 0270's `tab-action-cable-transport`.
- 2026-12-03: 0262's row reflects trails#10888, where most of the port is
  already written.
- 2026-12-03: bar item 9, package readiness (README rewrite, licences
  with upstream notices, AGENTS.md, SECURITY.md, package metadata).
- 2026-12-03: `AGENTS.md` is for developing trails (owner): the `CLAUDE.md`
  files are renamed to it and the root file's package rulings distributed.
- 2026-12-03: licence work reframed as respecting upstream licences term by
  term (owner); `launch-third-party-licence-audit` added.
- 2026-12-04: Open question 5 decided: trails (the framework and tooling)
  is MIT; gem and Ruby ports are dependencies under their own licences,
  stated in `LICENSES.md`.
- 2026-12-04: `launch-docs-accuracy-pass` added: the guides state as "not ported"
  things main has since shipped (Jbuilder, cloud storage services,
  `atomFeed`), and the docs home page dates from April.
- 2026-12-04: the DHH message is dropped (owner); no direct outreach.
- 2026-12-04: a sweep of the other public surfaces after the docs miss adds
  `launch-api-reference-all-packages`, `launch-examples-built-and-listed`
  and `launch-community-files`, and records that npm `latest` points at
  `0.1.0-alpha0.1`.
