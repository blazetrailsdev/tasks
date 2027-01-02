---
title: "The message of a mocked call shows an unsaved change to a readonly attribute"
status: in-progress
updated: 2027-01-02
rfc: "0470-app-testing"
cluster: null
packages: []
deps: []
deps-rfc: []
est-loc: 50
priority: null
pr: trails#12197
claim: "2027-01-02T00:55:29Z"
assignee: "a-mocked-call-reads-every-preload-of-its-argument-at-the-call"
blocked-by: null
closed-reason: null
---

## Context

The message of a failed mocked call shows a record that was already in the association's target with its unsaved changes of the call. `mergeAtCall` (`packages/activesupport/lib/testing/method-call-assertions.ts:305-339`, from trails#12185) does that by writing those values onto the queried row with `_writeAttribute`. It skips readonly attributes, because the write raises `ReadonlyAttributeError` where `raiseOnAssignToAttrReadonly` is on (`activerecord/lib/active_record/readonly_attributes.rb:60-66`).

So with that setting off, an unsaved change to a readonly attribute is missing from the message. With `attrReadonly("name")`, entrant 1 in the target, `record.name = "dirty"` before the call and `[[]]` expected, the message shows `name: "Ruby Developer"`. Ruby shows `"dirty"`: `merge_target_lists` keeps the record in memory and does not copy a readonly attribute over it (`activerecord/lib/active_record/associations/collection_association.rb:338-355`). Only the message is affected. The record keeps its value and the comparison is right. Found in the review of trails#12185.

The message has a second gap of the same kind. `stateAtCall` (`method-call-assertions.ts:278-284`) keeps `record.attributes`, whose values are live references. A JSON attribute that the block changes in place after the call, such as `record.settings.theme = "dark"`, therefore shows the later value. Ruby builds the message inside the call, so it shows the value of the call.

Converged shape: the message shows what `merge_target_lists` leaves on the record at the call, so the record's own value for an attribute that is changed or readonly, and the queried value for the others. The shown values are set without the writer that raises, and nothing is written to the live record. Mutable values are copied at the call.

## Acceptance criteria

- With `raiseOnAssignToAttrReadonly` off, the message shows an unsaved change to a readonly attribute made before the call.
- With it on, "compares an association whose target holds a record with a readonly attribute" still passes.
- A change that the block makes after the call is still not shown.
- A JSON attribute of a record in the target that the block changes in place after the call is shown with its value at the call.
- Tests on canonical models cover the first and the last point and fail on the old code.
