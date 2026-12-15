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
priority: 3
pr: null
claim: "2026-12-15T12:23:10Z"
assignee: "writebook-helpers-render-promises-for-block-tags"
blocked-by: "waits on a Rails release that ships Sec-Fetch-Site verification (Rails 8.2; vendor/rails-main/8b06b0eb98315cbbd6d7f526112cd8d909ff787c/actionpack/lib/action_controller/metal/request_forgery_protection.rb:622-707): vendor/rails is v8.1.4.1, and the acceptance criteria port it when vendored Rails reaches it, or on an operator ruling"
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
