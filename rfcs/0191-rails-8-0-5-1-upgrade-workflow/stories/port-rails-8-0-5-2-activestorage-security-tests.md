---
title: "Port the 48 activestorage tests added by the 8.0.5.2 security releases"
status: blocked
updated: 2026-12-04
rfc: "0191-rails-8-0-5-1-upgrade-workflow"
cluster: post-flip
packages: ["activestorage"]
deps:
  - activestorage-proxy-rotated-session-cookie-test
deps-rfc: []
est-loc: 450
priority: null
pr: trails#11108
claim: "2026-12-04T17:45:11Z"
assignee: "bump-ledger-misses-tests-added-outside-ledgered-files"
blocked-by: "47 of 48 ported by trails#11108; the rotated-session-cookie test waits on activestorage-proxy-rotated-session-cookie-test (the dummy app is not booted for integration tests)"
closed-reason: null
---

## Context

The 8.0.2 → 8.0.5.2 security releases added tests to 11 activestorage test files.
trails#10689 (`rails-8-0-5-2-activestorage`, RFC 0256) ported the fixes
those tests cover, but not the tests: the bump ledger listed added tests in only
5 files, so the story never named these (see
`bump-ledger-misses-tests-added-outside-ledgered-files`). On 2026-12-04
`pnpm parity:test -- --package activestorage --missing` reports 513/564, and
all 48 missing tests are these.

| Rails file (`vendor/rails/v8.0.5.2/activestorage/test/`)                                                                                                                                                                       | Missing |
| ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------- |
| `service/disk_service_test.rb` (`path_for` / `InvalidKeyError`, `delete_prefixed` globbing)                                                                                                                                    | 17      |
| `models/blob_test.rb` (traversal key, nil content type, `open` extension handling)                                                                                                                                             | 8       |
| `controllers/blobs/proxy_controller_test.rb` (committed responses, byte range limits, rotated session cookie)                                                                                                                  | 7       |
| `previewer/video_previewer_test.rb` (ffmpeg allowed formats)                                                                                                                                                                   | 5       |
| `models/filename_test.rb` (`base` / `extension` read `sanitized`)                                                                                                                                                              | 3       |
| `controllers/disk_controller_test.rb` (traversal keys)                                                                                                                                                                         | 2       |
| `models/attached/one_test.rb`, `models/variant_test.rb`, `analyzer/video_analyzer_test.rb`, `analyzer/audio_analyzer_test.rb`, `analyzer/image_analyzer/image_magick_test.rb`, `controllers/direct_uploads_controller_test.rb` | 1 each  |

## Acceptance criteria

- [ ] All 48 tests are ported by name into their convention TS files
- [ ] A test that fails exposes a gap in trails#10689's port: fixed here, or
      filed as a story with the test as a `PERMANENT-SKIP` only by owner ruling
- [ ] `parity:test --package activestorage` reports no missing test
