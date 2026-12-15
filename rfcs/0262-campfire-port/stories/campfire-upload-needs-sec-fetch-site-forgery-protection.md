---
title: "campfire-upload-needs-sec-fetch-site-forgery-protection"
status: blocked
updated: 2026-12-15
rfc: "0262-campfire-port"
cluster: null
packages: []
deps:
  - vendor-rails-main-for-has-json
deps-rfc: []
est-loc: null
priority: null
pr: null
claim: "2026-12-15T02:46:14Z"
assignee: "campfire-upload-needs-sec-fetch-site-forgery-protection"
blocked-by: "Waits on trails' vendored Rails reaching the release that adds Sec-Fetch-Site verification to RequestForgeryProtection (Rails 8.2); vendor/rails is v8.1.4.1, which verifies by token only"
closed-reason: null
---

## Context

Campfire 1.5.13 pins Rails 8.2 alpha (`vendor/campfire/v1.5.13/Gemfile.lock:113`). Its
`UploadingFilesTest` ("uploading a file with forgery protection on",
`vendor/campfire/v1.5.13/test/system/uploading_files_test.rb`) turns on
`ActionController::Base.allow_forgery_protection` and uploads a file through
`app/javascript/models/file_uploader.js`, a bare `XMLHttpRequest` that sends no CSRF token.
Under Rails 8.2 the request passes forgery protection on the browser's `Sec-Fetch-Site:
same-origin` header. trails ports Rails 8.0.5.2's `RequestForgeryProtection`
(`vendor/rails/v8.0.5.2/actionpack/lib/action_controller/metal/request_forgery_protection.rb`),
which verifies by token only, so the upload is rejected with "Can't verify CSRF token
authenticity" (422). The test is `it.skip` in
`examples/campfire/test/system/uploading-files.test.ts`.

## Acceptance criteria

- trails' forgery protection accepts a same-origin request by its `Sec-Fetch-Site` header, as
  Rails 8.2's does (ported from the Rails version that adds it, when trails' vendored Rails
  reaches it), or the operator rules otherwise.
- The test runs unskipped and passes.
