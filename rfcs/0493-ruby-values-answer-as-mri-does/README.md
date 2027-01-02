---
rfc: "0493-ruby-values-answer-as-mri-does"
title: "Ruby values answer as MRI does"
status: active
created: 2027-01-01
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - actionpack
  - actionview
  - activemodel
  - activerecord
  - activesupport
  - date
  - hashie
  - i18n
  - mail
  - msgpack
  - parity
  - rack-session
  - ruby-compat
  - scripts
  - solid-queue
  - trailties
  - tzinfo
clusters:
  - numbers
  - hashes-and-equality
  - text-and-serialization
  - dates-and-times
  - process-and-network
  - native-js-and-speed
related-rfcs:
  - "0190-native-js-hash-forms"
  - "0194-ruby-compat-native-first"
  - "0308-date"
  - "0332-parity"
  - "0348-ruby-compat"
priority: 6
---

# RFC 0493 — Ruby values answer as MRI does

## Summary

Ported gems and Rails code rely on ruby-compat and date to behave as Ruby's own classes do. In the cases below they answer something else, often without raising: a decimal loses digits, a bad response header is accepted, a file's bytes are replaced. This RFC takes 33 open stories from the package RFCs. 27 make a case answer as Ruby 3.3.11 does. The other six make ruby-compat and date smaller or faster, and change no answer.

Ruby's answer is not worth any price. ruby-compat should shrink over time and stay fast, and native JS comes first wherever it does the job. The rules under "Design" hold every story to that.

## Motivation

Every story was compared with trails `main` at `00ffb1e3a4` (2027-01-01). Two words say how:

- **Ran:** the fault was reproduced by running it. 29 stories.
- **Read:** the code at that commit still has the shape the story describes. It was not run. 4 stories, all in `native-js-and-speed`.

**Some of what I ran, and what happened:**

| Case                                             | Ruby 3.3.11      | trails        |
| ------------------------------------------------ | ---------------- | ------------- |
| `BigDecimal(1234, 3)`                            | `0.1234e4`       | `0.123e4`     |
| `Integer("-0")`                                  | `0`              | `-0`          |
| `Float(x)` where `x.to_f` gives a String         | `TypeError`      | the String    |
| Two equal ranges as Hash keys                    | 1 key            | 2 keys        |
| `JSON.generate({ nil => 1 })`                    | key `""`         | key `"null"`  |
| Read a file that holds three invalid UTF-8 bytes | the same bytes   | three U+FFFD  |
| `Time.utc(294276, 12, 31)`                       | a Time           | raises        |
| Walk `date.step(limit)` twice                    | 3 dates, 3 dates | 3 dates, none |
| A response header value that holds CR LF         | refused          | accepted      |

**The 27 stories about a wrong answer were run on both sides.** The same expressions were given to Ruby 3.3.11, with bigdecimal 3.1.5 and json 3.2.0, and to the built trails packages. All 27 still differ. The JSON cases were run again in Ruby with json 3.0.1, the version trails ports. Its answers are the same but one: `JSON.dump` of a binary String works in 3.0.1 and raises in 3.2.0. Use 3.0.1's answer.

Two of the others were run against a local build that has the same code: `Hash#set` hashes a new object key twice, and five renders of one unchanged template import it five times.

The estimates add up to 3,120 LOC. 27 of the stories change ruby-compat or its callers, for 2,620 LOC. Three of those, for 1,300 LOC, replace its helpers with native JS.

### Where the stories come from

All 33 were moved here, in the PR that adds this RFC, from 0308-date (7), 0332-parity (3) and 0348-ruby-compat (23).

## Design

### Native JS, speed and size come first

- **Name a caller.** Before any change, name the code in a trails package or an app that gets the wrong answer. If there is none, close the story.
- **Try native JS at the caller first.** Change ruby-compat only when the caller cannot use a native form.
- **Do not slow a hot helper.** Benchmark it before and after, as `scripts/bench/ruby-compat-dispatch.mts` does, and put both numbers in the PR. Accept no measurable slowdown.
- **Keep ruby-compat from growing.** Report the change in lines and exports under `packages/ruby-compat/lib`. Delete what the fix makes unnecessary, and give a reason for any growth.

The `native-js-and-speed` stories change no answer, so the first two rules do not apply to them. They need the same tests to pass, and the numbers before and after.

These win over the rules below. A story that cannot meet them is closed, with the reason on record.

### Rules for every story

- Start with a test that fails on `main`, and take its expected value from running Ruby 3.3.11, not from reading.
- Pin the gems before you compare, because a plain `require` can load a newer one: `gem "bigdecimal", "3.1.5"` and `gem "json", "3.0.1"`. Those are the versions trails ports.
- Cite the MRI or gem source the port follows, as the story does.
- When ruby-compat is the place to fix, fix the value where it is made, not with a check at each caller.
- Search for callers that depend on the old answer, and run the tests of the packages that hold them. `hashAref`, `Hash#default` and `rbHash` have the most.
- If the change makes a workaround in another package unnecessary, delete it in the same PR.

Each story file ends with a "Re-checked 2027-01-01" note. It gives the current result, and corrects file paths and claims that have gone out of date.

### Order inside this RFC

The three `ruby-compat-native-…` stories add to the same table, `packages/parity/lib/api-compare/enumerable-idioms.ts`. Do them one at a time.

The story files carry these dependencies in `deps`:

- `kernel-integer-loses-digits-past-2-53-and-rejects-binary-strings` comes before `kernel-integer-negative-zero-is-integer-zero`.
- `range-has-no-eql-or-hash` comes before `rb-hash-hashes-an-object-without-a-ruby-hash-by-identity`.
- `marshal-dump-temporal-instant-zoned-date-time-and-js-date` comes before `marshal-cannot-dump-a-plain-date-time-or-time-seat`.
- `io-read-keeps-invalid-utf8-bytes` comes before `ruby-compat-decoders-strip-a-byte-order-mark`.

### `numbers` (5)

Conversions and decimal arithmetic give the digits MRI gives.

- `big-decimal-rounds-an-integer-to-the-precision-argument`: `BigDecimal(1234, 3)` keeps all four digits. Ran.
- `kernel-float-checks-what-to-f-gives`: `Float()` raises when `to_f` gives a String. Ran.
- `kernel-integer-loses-digits-past-2-53-and-rejects-binary-strings`: `Integer()` reads a binary String. Ran.
- `kernel-integer-negative-zero-is-integer-zero`: `Integer("-0")` is 0. Ran.
- `to-s-of-primitive-negative-zero-is-integer-zero`: an integer zero never prints as `-0.0`. Ran.

### `hashes-and-equality` (6)

A Hash answers nil where Ruby does, and equal values are one key.

- `hash-aref-answers-undefined-for-a-stored-undefined`: `hash[key]` answers nil, never `undefined`. Ran.
- `hash-default-returns-nil-not-undefined`: `Hash#default` answers nil. Ran.
- `hash-delete-if-keep-if-reject-have-no-map-arm`: `reject` drops the default. It adds no `Map` arm. Ran.
- `inspect-hash-drops-the-symbol-keys-of-a-plain-object`: `inspect` prints every key. Ran.
- `range-has-no-eql-or-hash`: two equal ranges are one Hash key. Ran.
- `rb-hash-hashes-an-object-without-a-ruby-hash-by-identity`: an object with no `hash` of its own hashes by identity. Ran.

### `text-and-serialization` (9)

Bytes, names and values survive being read, written and dumped.

- `json-generate-spells-floats-as-fpconv`: `JSON.generate` writes a Float as Ruby does. Ran.
- `json-generate-writes-a-nil-key-as-empty`: a nil key is written as `""`. Ran.
- `marshal-dumps-native-js-errors`: `Marshal.dump` takes a native `Error`. Ran.
- `marshal-reads-a-plain-hashs-class-from-its-constructor-key`: a Hash with a `constructor` key can be dumped. Ran.
- `marshal-dump-temporal-instant-zoned-date-time-and-js-date`: `Marshal.dump` takes the JS time values. Ran.
- `marshal-cannot-dump-a-plain-date-time-or-time-seat`: `Marshal.dump` takes a `Temporal.PlainDateTime`. Ran.
- `io-read-keeps-invalid-utf8-bytes`: reading a file does not replace its bytes. Ran.
- `ruby-compat-decoders-strip-a-byte-order-mark`: a leading byte order mark is kept. Ran.
- `to-sym-binary-string-and-leading-colon`: `"a".to_sym` and `":a".to_sym` differ. Ran.

### `dates-and-times` (5)

Dates and times accept and refuse what MRI does.

- `time-vtm-answers-nan-past-the-js-date-range`: `Time.utc(294276, 12, 31)` works. Ran.
- `time-utc-offset-takes-a-string-subclass`: a `SafeBuffer` works as a UTC offset. Ran.
- `plain-date-seat-equals-date-is-not-symmetric`: a `Temporal.PlainDate` and its `Date` are one Hash key. Ran.
- `date-allocators-switch-on-argc-for-given-nil`: `Date.civil(2020, nil)` raises. Ran.
- `date-step-upto-downto-return-enumerator`: `date.step(limit)` can be walked twice. Ran.

### `process-and-network` (2)

Two faults that reach an app's security and its shutdown.

- `net-http-response-header-writes-go-through-set-field`: a CR or LF in a response header is refused. Ran.
- `system-exit-extends-exception-not-error`: a bare `rescue` does not catch `exit`. Ran.

### `native-js-and-speed` (6)

ruby-compat gets smaller or faster, and every answer stays the same.

- `ruby-compat-native-credits-and-sweep`: `isEmpty`, `flatten`, `groupBy` and six more are plain JS wherever JS does the same. Read.
- `ruby-compat-native-required-literal-key`: `fetch`, `hashAref`, `slice` and `except` with a literal key are plain JS. Read.
- `ruby-compat-native-credit-each-key-reject`: `eachKey` on a plain object is a `for` loop. Read.
- `hash-set-hashes-an-object-key-twice`: a query cache hit hashes its key fewer times. Ran.
- `tse-result-imports-an-unchanged-template-once`: a server does not keep one more module for each render. Ran.
- `date-drop-tzdata-readers-tzinfo-used`: three exports that nothing calls are deleted, with their data. Read.

### Work that active RFCs wait for

None. On 2027-01-01 no open story in an active RFC had a dependency in 0308-date or 0348-ruby-compat.

## Non-goals

- **Fidelity that costs more than it gives.** Six stories were run and differ from Ruby, but stay in their package RFCs. Each says there what would make it worth starting:
  - `big-decimal-lacks-sqrt-power-floor-ceil-and-truncate`
  - `bigdecimal-exponent-past-2-53-prints-rounded`
  - `big-decimal-zero-keeps-its-exponent-word`
  - `container-equality-runs-through-exec-recursive-paired`
  - `hash-merge-drops-a-map-receivers-entries`
  - `time-minus-a-time-answers-a-boxed-float`
- **`Map` arms in the hash helpers:** a caller that holds a bare `Map` uses `Map`.
- **Ruby features with no caller:** methods nobody needs stay in the package RFCs.
- **Time beyond Temporal's range:** `time-holds-an-epoch-past-temporals-range` and `time-obj2vint-keeps-a-bignum-year` need a decision on how a Time is stored. `time-vtm-answers-nan-past-the-js-date-range` is here because a Time can already hold that epoch, and only the arithmetic between fields and epoch goes wrong.
- **New encodings:** Shift_JIS, EUC-JP and Windows-1252 converters stay in 0348-ruby-compat.
- **X.509 names, Zlib and Psych:** real differences, left in 0348-ruby-compat.

## Alternatives considered

- **One RFC per class:** most would hold one or two stories. The rules and the way to verify are the same for all.
- **Fix only what an app has reported:** most of these fail silently, so a report would come long after the damage. A caller that gets the wrong answer is enough.
- **Match MRI everywhere:** it grows ruby-compat and slows its hot helpers for cases that nothing reaches.

## Rollout

1. **Merge.** The finalizer assigns the number, and `tasks ingest` moves the 33 rows.
2. **Activate:** `tasks rfc-status <rfc> active`.
3. **Mark stories ready,** one cluster at a time: `tasks status-set <id> ready --from draft`.
4. **Phase 1**, the stories that lose data or let a bad header through:
   - `net-http-response-header-writes-go-through-set-field`
   - `io-read-keeps-invalid-utf8-bytes`
   - `big-decimal-rounds-an-integer-to-the-precision-argument`
5. **Phase 2**, the stories that make ruby-compat and date smaller or faster:
   - `ruby-compat-native-credits-and-sweep`
   - `ruby-compat-native-credit-each-key-reject`
   - `ruby-compat-native-required-literal-key`
   - `hash-set-hashes-an-object-key-twice`
   - `tse-result-imports-an-unchanged-template-once`
   - `date-drop-tzdata-readers-tzinfo-used`
6. **Phase 3**, the stories that others wait for:
   - `kernel-integer-loses-digits-past-2-53-and-rejects-binary-strings`
   - `range-has-no-eql-or-hash`
   - `marshal-dump-temporal-instant-zoned-date-time-and-js-date`
7. **Phase 4**, the other 17 stories under "Design", in any order. The 4 that wait for another story follow it:
   - `kernel-integer-negative-zero-is-integer-zero`
   - `rb-hash-hashes-an-object-without-a-ruby-hash-by-identity`
   - `marshal-cannot-dump-a-plain-date-time-or-time-seat`
   - `ruby-compat-decoders-strip-a-byte-order-mark`

The phases are a preference. Only `deps` holds a story back.

### Stories closed by the same check

These stay in their package RFCs, and are closed:

- `rational-cmp-coerces-a-big-decimal`: done in trails#12064.
- `time-to-f-divides-the-nanosecond-double`: done. trails gives `1750000000.2499998`, as Ruby does.

## Verification

| Measure                                                                         | Now         | Target |
| ------------------------------------------------------------------------------- | ----------- | ------ |
| Rows of the table under "Motivation" with the right answer, each held by a test | 0 of 9      | 9 of 9 |
| Wrong-answer stories closed by a change whose test failed before it             | none yet    | all    |
| Helper calls the three native stories name that plain JS could replace          | not counted | 0      |
| Hot helpers measurably slower than before                                       | 0           | 0      |
| Growth of `packages/ruby-compat/lib` without a reason in its PR                 | 0           | 0      |
| Stories open                                                                    | 33          | 0      |

## Open questions

None.

## Changelog

- 2027-01-01: initial RFC
