---
rfc: "0000-ruby-values-answer-as-mri-does"
title: "Ruby values answer as MRI does"
status: draft
created: 2027-01-01
updated: 2027-01-01
owner: "@deanmarano"
packages:
  - activemodel
  - activerecord
  - activesupport
  - app-parity
  - date
  - hashie
  - msgpack
  - ruby-compat
  - trailties
  - tzinfo
clusters:
  - numbers
  - hashes-and-equality
  - text-and-serialization
  - dates-and-times
  - process-and-network
related-rfcs:
  - "0308-date"
  - "0348-ruby-compat"
priority: 5
---

# RFC — Ruby values answer as MRI does

## Summary

Ported gems and Rails code rely on ruby-compat and date to behave as Ruby's own classes do. In the cases below they answer something else, often without raising: a decimal loses digits, a merge loses entries, a file's bytes are replaced. This RFC takes 33 open stories from the ruby-compat and date package RFCs and makes each case answer as Ruby 3.3.11 does.

## Motivation

Every story was compared with trails `main` at `00ffb1e3a4` (2027-01-01). Two words say how:

- **Ran:** the fault was reproduced by running that commit. 33 stories.
- **Read:** the code at that commit still has the shape the story describes. It was not run. 0 stories.

**Some of what I ran, and what happened:**

| Case                                               | Ruby 3.3.11       | trails         |
| -------------------------------------------------- | ----------------- | -------------- |
| `BigDecimal(1234, 3)`                              | `0.1234e4`        | `0.123e4`      |
| `Integer("-0")`                                    | `0`               | `-0`           |
| `Float(x)` where `x.to_f` gives a String           | `TypeError`       | the String     |
| `merge` on a Hash held in a `Map`                  | keeps its entries | loses them     |
| Two equal ranges as Hash keys                      | 1 key             | 2 keys         |
| Two equal arrays that contain themselves, compared | `true`            | stack overflow |
| `JSON.generate({ nil => 1 })`                      | key `""`          | key `"null"`   |
| Read a file that holds three invalid UTF-8 bytes   | the same bytes    | three U+FFFD   |
| `Time.utc(294276, 12, 31)`                         | a Time            | raises         |
| Walk `date.step(limit)` twice                      | 3 dates, 3 dates  | 3 dates, none  |
| A response header value that holds CR LF           | refused           | accepted       |

**All 33 were run on both sides.** The same expressions were given to Ruby 3.3.11, with bigdecimal 3.1.5 and json 3.2.0, and to the built trails packages. Every story here still differs. The JSON cases were run again in Ruby with json 3.0.1, the version trails ports. Its answers are the same but one: `JSON.dump` of a binary String works in 3.0.1 and raises in 3.2.0. Use 3.0.1's answer.

The estimates add up to 2,350 LOC.

### Where the stories come from

All 33 were moved here, in the PR that adds this RFC, from 0308-date (7) and 0348-ruby-compat (26).

## Design

### Rules for every story

- Start with a test that fails on `main`, and take its expected value from running Ruby 3.3.11, not from reading.
- Pin the gems before you compare, because a plain `require` can load a newer one: `gem "bigdecimal", "3.1.5"` and `gem "json", "3.0.1"`. Those are the versions trails ports.
- Cite the MRI or gem source the port follows, as the story does.
- Fix the value where it is made. Do not add a check at the callers.
- Search for callers that depend on the old answer, and run the tests of the packages that hold them. `hashAref`, `Hash#default` and `rbHash` have the most.
- If the change makes a workaround in another package unnecessary, delete it in the same PR.

Each story file ends with a "Re-checked 2027-01-01" note. It gives the current result, and corrects file paths and claims that have gone out of date.

### Order inside this RFC

The story files carry these dependencies in `deps`:

- `big-decimal-zero-keeps-its-exponent-word` comes before `bigdecimal-exponent-past-2-53-prints-rounded`.
- `kernel-integer-loses-digits-past-2-53-and-rejects-binary-strings` comes before `kernel-integer-negative-zero-is-integer-zero`.
- `hash-delete-if-keep-if-reject-have-no-map-arm` comes before `hash-merge-drops-a-map-receivers-entries`.
- `range-has-no-eql-or-hash` comes before `rb-hash-hashes-an-object-without-a-ruby-hash-by-identity`.
- `marshal-dump-temporal-instant-zoned-date-time-and-js-date` comes before `marshal-cannot-dump-a-plain-date-time-or-time-seat`.
- `io-read-keeps-invalid-utf8-bytes` comes before `ruby-compat-decoders-strip-a-byte-order-mark`.

### `numbers` (8)

Conversions and decimal arithmetic give the digits MRI gives.

- `big-decimal-rounds-an-integer-to-the-precision-argument`: `BigDecimal(1234, 3)` keeps all four digits. Ran.
- `big-decimal-zero-keeps-its-exponent-word`: a zero does not change the precision of a sum. Ran.
- `bigdecimal-exponent-past-2-53-prints-rounded`: a very large exponent prints exactly. Ran.
- `big-decimal-lacks-sqrt-power-floor-ceil-and-truncate`: `BigDecimal` has the five methods it lacks. Ran.
- `kernel-float-checks-what-to-f-gives`: `Float()` raises when `to_f` gives a String. Ran.
- `kernel-integer-loses-digits-past-2-53-and-rejects-binary-strings`: `Integer()` reads a binary String. Ran.
- `kernel-integer-negative-zero-is-integer-zero`: `Integer("-0")` is 0. Ran.
- `to-s-of-primitive-negative-zero-is-integer-zero`: an integer zero never prints as `-0.0`. Ran.

### `hashes-and-equality` (8)

A Hash answers the same whichever JavaScript object holds it, and equal values are one key.

- `hash-aref-answers-undefined-for-a-stored-undefined`: `hash[key]` answers nil, never `undefined`. Ran.
- `hash-default-returns-nil-not-undefined`: `Hash#default` answers nil. Ran.
- `hash-delete-if-keep-if-reject-have-no-map-arm`: `delete_if` and `reject` work on a `Map`. Ran.
- `hash-merge-drops-a-map-receivers-entries`: `merge` keeps the entries of a `Map`. Ran.
- `inspect-hash-drops-the-symbol-keys-of-a-plain-object`: `inspect` prints every key. Ran.
- `range-has-no-eql-or-hash`: two equal ranges are one Hash key. Ran.
- `rb-hash-hashes-an-object-without-a-ruby-hash-by-identity`: an object with no `hash` of its own hashes by identity. Ran.
- `container-equality-runs-through-exec-recursive-paired`: comparing two recursive arrays ends. Ran.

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

### `dates-and-times` (6)

Dates and times accept and refuse what MRI does.

- `time-minus-a-time-answers-a-boxed-float`: `time - time` is a Float. Ran.
- `time-vtm-answers-nan-past-the-js-date-range`: `Time.utc(294276, 12, 31)` works. Ran.
- `time-utc-offset-takes-a-string-subclass`: a `SafeBuffer` works as a UTC offset. Ran.
- `plain-date-seat-equals-date-is-not-symmetric`: a `Temporal.PlainDate` and its `Date` are one Hash key. Ran.
- `date-allocators-switch-on-argc-for-given-nil`: `Date.civil(2020, nil)` raises. Ran.
- `date-step-upto-downto-return-enumerator`: `date.step(limit)` can be walked twice. Ran.

### `process-and-network` (2)

Two faults that reach an app's security and its shutdown.

- `net-http-response-header-writes-go-through-set-field`: a CR or LF in a response header is refused. Ran.
- `system-exit-extends-exception-not-error`: a bare `rescue` does not catch `exit`. Ran.

## Non-goals

- **Ruby features with no caller:** methods nobody needs stay in the package RFCs.
- **Time beyond Temporal's range:** `time-holds-an-epoch-past-temporals-range` and `time-obj2vint-keeps-a-bignum-year` need a decision on how a Time is stored. `time-vtm-answers-nan-past-the-js-date-range` is here because a Time can already hold that epoch, and only the arithmetic between fields and epoch goes wrong.
- **New encodings:** Shift_JIS, EUC-JP and Windows-1252 converters stay in 0348-ruby-compat.
- **X.509 names, Zlib and Psych:** real differences, left in 0348-ruby-compat to keep this RFC at 33.

## Alternatives considered

- **One RFC per class:** `BigDecimal` alone would give four stories. The rules and the way to verify are the same for all.
- **Fix only what an app has reported:** most of these fail silently, so a report would come long after the damage.

## Rollout

1. **Merge.** The finalizer assigns the number, and `tasks ingest` moves the 33 rows.
2. **Activate:** `tasks rfc-status <rfc> active`.
3. **Mark stories ready,** one cluster at a time: `tasks status-set <id> ready --from draft`.
4. **Phase 1**, the stories that lose data or let a bad header through:
   - `net-http-response-header-writes-go-through-set-field`
   - `io-read-keeps-invalid-utf8-bytes`
   - `big-decimal-rounds-an-integer-to-the-precision-argument`
   - `hash-delete-if-keep-if-reject-have-no-map-arm`
5. **Phase 2**, the stories that others wait for:
   - `big-decimal-zero-keeps-its-exponent-word`
   - `kernel-integer-loses-digits-past-2-53-and-rejects-binary-strings`
   - `range-has-no-eql-or-hash`
   - `marshal-dump-temporal-instant-zoned-date-time-and-js-date`
6. **Phase 3**, the other 19 stories under "Design", in any order. The 6 that wait for another story follow it:
   - `bigdecimal-exponent-past-2-53-prints-rounded`
   - `kernel-integer-negative-zero-is-integer-zero`
   - `hash-merge-drops-a-map-receivers-entries`
   - `rb-hash-hashes-an-object-without-a-ruby-hash-by-identity`
   - `marshal-cannot-dump-a-plain-date-time-or-time-seat`
   - `ruby-compat-decoders-strip-a-byte-order-mark`

The phases are a preference. Only `deps` holds a story back.

### Stories closed by the same check

These stay in their package RFCs, and are closed:

- `rational-cmp-coerces-a-big-decimal`: done in trails#12064.
- `time-to-f-divides-the-nanosecond-double`: done. trails gives `1750000000.2499998`, as Ruby does.

## Verification

| Measure                                                                         | Now      | Target   |
| ------------------------------------------------------------------------------- | -------- | -------- |
| Rows of the table under "Motivation" with the right answer, each held by a test | 0 of 11  | 11 of 11 |
| Stories closed by a code change whose test failed before it                     | none yet | all      |
| Stories open                                                                    | 33       | 0        |

## Open questions

None.

## Changelog

- 2027-01-01: initial RFC
