// Failing-fixture tests for the importable validate() core. Each case builds
// in-memory {rfcs, stories} (the loadAll() shape) — exactly what makes
// validate() unit-testable without disk — flips one field into a violating
// state, and asserts the matching error fires (or, for the deliberately-legal
// cases, that none does).
//
// Standalone runner, no framework: collect failures and throw at the end so an
// uncaught exception sets a non-zero exit code. No node:* imports, no process.*
// references — the same purity constraints the validator itself holds to.
import {
  DEFAULT_MAX_EST_LOC,
  MAX_EST_LOC,
  parseMaxEstLoc,
  effectiveStoryStatus,
  unattributedWarnings,
  validate,
} from "./validate-lib.mjs";

const failures = [];
function test(name, fn) {
  try {
    fn();
  } catch (e) {
    failures.push(`${name}: ${e.message}`);
  }
}

function assert(cond, msg) {
  if (!cond) throw new Error(msg);
}

// Asserts at least one error mentions `needle`; returns nothing.
function expectError(errors, needle) {
  assert(
    errors.some((e) => e.includes(needle)),
    `expected an error matching "${needle}", got:\n  ${errors.join("\n  ") || "(none)"}`,
  );
}

function expectClean(errors) {
  assert(errors.length === 0, `expected no errors, got:\n  ${errors.join("\n  ")}`);
}

function rfc(overrides = {}, fmOverrides = {}) {
  return {
    dir: "0001-alpha",
    file: "rfcs/0001-alpha/README.md",
    lines: 10,
    body: "",
    frontmatter: {
      rfc: "0001-alpha",
      title: "Alpha",
      status: "active",
      created: new Date("2026-01-01"),
      updated: new Date("2026-01-02"),
      owner: "@owner",
      clusters: ["core"],
      ...fmOverrides,
    },
    ...overrides,
  };
}

function story(overrides = {}, fmOverrides = {}) {
  const id = overrides.id ?? "story-a";
  return {
    id,
    rfc: "0001-alpha",
    file: `rfcs/0001-alpha/stories/${id}.md`,
    lines: 10,
    body: "",
    frontmatter: {
      title: "Story A",
      status: "ready",
      rfc: "0001-alpha",
      cluster: "core",
      deps: [],
      "deps-rfc": [],
      "est-loc": 10,
      priority: null,
      pr: null,
      claim: null,
      assignee: null,
      "blocked-by": null,
      updated: new Date("2026-01-02"),
      ...fmOverrides,
    },
    ...overrides,
  };
}

// ── baseline ──
test("baseline rfc + story validate clean", () => {
  expectClean(validate({ rfcs: [rfc()], stories: [story()] }).errors);
});

// ── status cross-field invariants ──
test("ready with non-null claim is rejected", () => {
  const errors = validate({
    rfcs: [rfc()],
    stories: [story({}, { claim: "2026-01-01T00:00:00Z" })],
  }).errors;
  expectError(errors, "status: ready must have null claim");
});

test("draft with non-null pr is rejected", () => {
  const errors = validate({
    rfcs: [rfc()],
    stories: [story({}, { status: "draft", pr: 42 })],
  }).errors;
  expectError(errors, "status: draft must have null pr");
});

// ── pr format ──
test("a repo#N pr is legal", () => {
  for (const pr of ["trails#7228", "tasks#94", "trailmap#20", "tasks-legacy#28"]) {
    expectClean(
      validate({
        rfcs: [rfc()],
        stories: [
          story({}, { status: "done", claim: "2026-01-01T00:00:00Z", assignee: "agent", pr }),
        ],
      }).errors,
    );
  }
});

// A bare number is ambiguous across trails/tasks/trailmap, so it is malformed.
test("a malformed pr is rejected", () => {
  for (const pr of ["#7228", "trails#", "trails#0", "Trails#7", "7228", 7, 0, -3, 1.5]) {
    const errors = validate({
      rfcs: [rfc()],
      stories: [
        story({}, { status: "done", claim: "2026-01-01T00:00:00Z", assignee: "agent", pr }),
      ],
    }).errors;
    expectError(errors, "pr must be repo#N");
  }
});

test("claimed without claim+assignee is rejected", () => {
  const errors = validate({
    rfcs: [rfc()],
    stories: [story({}, { status: "claimed" })],
  }).errors;
  expectError(errors, "status: claimed requires a claim timestamp");
  expectError(errors, "status: claimed requires an assignee");
});

test("in-progress without pr is rejected", () => {
  const errors = validate({
    rfcs: [rfc()],
    stories: [
      story(
        {},
        { status: "in-progress", claim: "2026-01-01T00:00:00Z", assignee: "agent", pr: null },
      ),
    ],
  }).errors;
  expectError(errors, "status: in-progress requires a pr");
});

test("blocked without blocked-by is rejected", () => {
  const errors = validate({
    rfcs: [rfc()],
    stories: [story({}, { status: "blocked", "blocked-by": null })],
  }).errors;
  expectError(errors, "status: blocked requires blocked-by");
});

test("blocked-by on a non-blocked story is rejected", () => {
  const errors = validate({
    rfcs: [rfc()],
    stories: [story({}, { status: "ready", "blocked-by": "waiting" })],
  }).errors;
  expectError(errors, "only blocked stories carry blocked-by");
});

// ── closed status + closed-reason ──
test("closed without closed-reason is rejected", () => {
  const errors = validate({
    rfcs: [rfc()],
    stories: [story({}, { status: "closed", "closed-reason": null })],
  }).errors;
  expectError(errors, "status: closed requires closed-reason");
});

test("closed with a closed-reason is legal", () => {
  expectClean(
    validate({
      rfcs: [rfc()],
      stories: [story({}, { status: "closed", "closed-reason": "superseded by 0042" })],
    }).errors,
  );
});

test("closed-reason on a non-closed story is rejected", () => {
  const errors = validate({
    rfcs: [rfc()],
    stories: [story({}, { status: "ready", "closed-reason": "superseded" })],
  }).errors;
  expectError(errors, "only closed stories carry closed-reason");
});

// ── deliberately-legal cases (match the CLI, don't invent a stricter rule) ──
test("done with null pr is legal", () => {
  expectClean(
    validate({
      rfcs: [rfc()],
      stories: [
        story({}, { status: "done", claim: "2026-01-01T00:00:00Z", assignee: "agent", pr: null }),
      ],
    }).errors,
  );
});

test("ready with un-done deps is legal", () => {
  const dep = story({ id: "dep" }, { status: "draft" });
  const dependent = story({ id: "story-a" }, { deps: ["dep"] });
  expectClean(validate({ rfcs: [rfc()], stories: [dep, dependent] }).errors);
});

// ── RFC closed with non-done story ──
test("closed RFC with an un-done story is rejected", () => {
  const errors = validate({
    rfcs: [rfc({}, { status: "closed" })],
    stories: [story({}, { status: "ready" })],
  }).errors;
  expectError(errors, "status: closed but story");
});

for (const [status, over] of [
  ["closed", true],
  ["superseded", true],
  ["draft", false],
  ["postponed", false],
]) {
  test(`${status} RFC with an unfinished story is ${over ? "rejected" : "clean"}`, () => {
    const { errors } = validate({
      rfcs: [
        rfc({}, { status, ...(status === "superseded" && { "superseded-by": "0002-beta" }) }),
        rfc({ dir: "0002-beta" }, { rfc: "0002-beta" }),
      ],
      stories: [story({}, { status: "draft" })],
    });
    if (over) expectError(errors, `status: ${status} but story "story-a" is "draft"`);
    else expectClean(errors);
  });
}

test("closed RFC with all stories done is clean", () => {
  expectClean(
    validate({
      rfcs: [rfc({}, { status: "closed" })],
      stories: [
        story(
          {},
          { status: "done", claim: "2026-01-01T00:00:00Z", assignee: "agent", pr: "trails#7" },
        ),
      ],
    }).errors,
  );
});

test("closed RFC with a mix of done and closed stories is clean", () => {
  expectClean(
    validate({
      rfcs: [rfc({}, { status: "closed" })],
      stories: [
        story(
          { id: "shipped" },
          { status: "done", claim: "2026-01-01T00:00:00Z", assignee: "agent", pr: "trails#7" },
        ),
        story({ id: "abandoned" }, { status: "closed", "closed-reason": "superseded" }),
      ],
    }).errors,
  );
});

// ── duplicate numeric prefix ──
test("two RFC dirs sharing a numeric prefix are rejected", () => {
  const a = rfc({ dir: "0007-alpha", file: "rfcs/0007-alpha/README.md" }, { rfc: "0007-alpha" });
  const b = rfc({ dir: "0007-beta", file: "rfcs/0007-beta/README.md" }, { rfc: "0007-beta" });
  const errors = validate({ rfcs: [a, b], stories: [] }).errors;
  expectError(errors, `duplicate RFC numeric prefix "0007"`);
});

test("the allowlisted 0022 prefix pair is not rejected", () => {
  const a = rfc({ dir: "0022-alpha", file: "rfcs/0022-alpha/README.md" }, { rfc: "0022-alpha" });
  const b = rfc({ dir: "0022-beta", file: "rfcs/0022-beta/README.md" }, { rfc: "0022-beta" });
  const errors = validate({ rfcs: [a, b], stories: [] }).errors;
  assert(
    !errors.some((e) => e.includes("duplicate RFC numeric prefix")),
    `0022 is allowlisted but got:\n  ${errors.join("\n  ")}`,
  );
});

test("several unnumbered 0000- placeholder RFCs are not rejected", () => {
  const a = rfc({ dir: "0000-alpha", file: "rfcs/0000-alpha/README.md" }, { rfc: "0000-alpha" });
  const b = rfc({ dir: "0000-beta", file: "rfcs/0000-beta/README.md" }, { rfc: "0000-beta" });
  const errors = validate({ rfcs: [a, b], stories: [] }).errors;
  assert(
    !errors.some((e) => e.includes("duplicate RFC numeric prefix")),
    `0000- placeholders must not collide but got:\n  ${errors.join("\n  ")}`,
  );
});

// ── created/updated date format ──
test("the literal YYYY-MM-DD placeholder is rejected", () => {
  const errors = validate({
    rfcs: [rfc({}, { created: "YYYY-MM-DD" })],
    stories: [story()],
  }).errors;
  expectError(errors, "created must be a YYYY-MM-DD date");
});

test("a malformed updated string on a story is rejected", () => {
  const errors = validate({
    rfcs: [rfc()],
    stories: [story({}, { updated: "06/13/2026" })],
  }).errors;
  expectError(errors, "updated must be a YYYY-MM-DD date");
});

test("a Date carrying a time-of-day component is rejected", () => {
  const errors = validate({
    rfcs: [rfc({}, { updated: new Date("2026-06-13T10:00:00Z") })],
    stories: [story()],
  }).errors;
  expectError(errors, "updated must be a YYYY-MM-DD date");
});

test("a real Date or YYYY-MM-DD string is accepted", () => {
  expectClean(
    validate({
      rfcs: [rfc({}, { created: new Date("2026-01-01"), updated: "2026-01-02" })],
      stories: [story()],
    }).errors,
  );
});

test("effectiveStoryStatus downgrades ready under every non-active RFC status", () => {
  for (const rfcStatus of ["draft", "postponed", "superseded", "closed", null]) {
    assert(
      effectiveStoryStatus(rfcStatus, "ready") === "draft",
      `ready under ${rfcStatus} RFC should be draft`,
    );
  }
});

test("effectiveStoryStatus keeps ready under an active RFC", () => {
  assert(effectiveStoryStatus("active", "ready") === "ready", "active RFC keeps ready");
});

test("effectiveStoryStatus passes non-ready statuses through as authored", () => {
  for (const storyStatus of ["draft", "claimed", "in-progress", "done", "blocked", "closed"]) {
    assert(
      effectiveStoryStatus("postponed", storyStatus) === storyStatus,
      `${storyStatus} under postponed RFC should stay ${storyStatus}`,
    );
  }
});

// ── est-loc ceiling ──
// The bound tracks btwhooks' PR_MAX_LOC. These read it from the constant rather
// than restating a number, so a retune needs one edit, not two — the failure
// mode this guards against is exactly the drift that left the validator at 500
// after the per-PR ceiling moved to 700.
test("est-loc at the ceiling is legal", () => {
  expectClean(validate({ rfcs: [rfc()], stories: [story({}, { "est-loc": MAX_EST_LOC })] }).errors);
});

test("est-loc above the ceiling is rejected, and the error names the bound", () => {
  const { errors } = validate({
    rfcs: [rfc()],
    stories: [story({}, { "est-loc": MAX_EST_LOC + 1 })],
  });
  expectError(errors, `exceeds the ${MAX_EST_LOC} LOC per-PR ceiling`);
});

// A done/closed story's est-loc is a historical estimate, not a claim about
// tomorrow's PR — `strip-freeform-comments-ar-remaining-dirs` shipped as one
// deliberate 9000 LOC sweep (PR #7195) and the ceiling has nothing left to say
// about it once it has shipped or been abandoned.
test("est-loc above the ceiling is legal once the story is done", () => {
  expectClean(
    validate({
      rfcs: [rfc()],
      stories: [story({}, { status: "done", "est-loc": MAX_EST_LOC + 1, pr: "trails#1" })],
    }).errors,
  );
});

test("an RFC's max-est-loc lifts the ceiling for its own stories", () => {
  expectClean(
    validate({
      rfcs: [rfc({}, { "max-est-loc": 2500 })],
      stories: [story({}, { "est-loc": 2200 })],
    }).errors,
  );
});

test("a story above its RFC's max-est-loc is rejected, naming the override", () => {
  const { errors } = validate({
    rfcs: [rfc({}, { "max-est-loc": 2500 })],
    stories: [story({}, { "est-loc": 2600 })],
  });
  expectError(errors, "exceeds the 2500 LOC per-PR ceiling (0001-alpha max-est-loc)");
});

test("max-est-loc at or below the default ceiling is rejected", () => {
  const { errors } = validate({
    rfcs: [rfc({}, { "max-est-loc": MAX_EST_LOC })],
    stories: [story()],
  });
  expectError(errors, `max-est-loc must be an integer above the ${MAX_EST_LOC} default ceiling`);
});

test("est-loc above the ceiling is legal once the story is closed", () => {
  expectClean(
    validate({
      rfcs: [rfc()],
      stories: [
        story({}, { status: "closed", "est-loc": MAX_EST_LOC + 1, "closed-reason": "won't do" }),
      ],
    }).errors,
  );
});

{
  const changedOf = (...ss) => new Set(ss.map((x) => x.file));
  const run = (rfcPkgs, s) =>
    unattributedWarnings({
      rfcs: [rfc({}, { packages: rfcPkgs })],
      stories: [s],
      changed: changedOf(s),
    });

  test("a story's own packages attribute it", () => {
    assert(run([], story({}, { packages: ["arel"] })).length === 0, "expected no warning");
  });
  test("a cited packages/<pkg>/ path attributes it", () => {
    const s = story({ body: "See packages/activerecord/src/base.ts:12." });
    assert(run(["arel", "activemodel"], s).length === 0, "expected no warning");
  });
  test("a one-package RFC attributes it", () => {
    assert(run(["arel"], story()).length === 0, "expected no warning");
  });
  test("an unattributed changed story warns, naming the backfill rule", () => {
    const w = run(["arel", "activemodel"], story({ body: "cites scripts/x.ts only" }));
    assert(w.length === 1, `expected one warning, got ${w.length}`);
    assert(w[0].includes("backfill-story-packages-on-open-stories"), w[0]);
  });
  test("an unattributed story not changed against origin/main does not warn", () => {
    const s = story();
    const w = unattributedWarnings({
      rfcs: [rfc({}, { packages: [] })],
      stories: [s],
      changed: new Set(),
    });
    assert(w.length === 0, "expected no warning");
  });
  test("a done or closed unattributed story does not warn", () => {
    for (const status of ["done", "closed"]) {
      assert(run([], story({}, { status })).length === 0, `expected no warning for ${status}`);
    }
  });
  test("an unattributed story is a warning, not a validate error", () => {
    expectClean(validate({ rfcs: [rfc({}, { packages: [] })], stories: [story()] }).errors);
  });
}

test("parseMaxEstLoc reads PR_MAX_LOC and falls back to the default", () => {
  assert(parseMaxEstLoc("1200") === 1200, "reads an integer");
  assert(parseMaxEstLoc(undefined) === DEFAULT_MAX_EST_LOC, "unset falls back");
  assert(parseMaxEstLoc("abc") === DEFAULT_MAX_EST_LOC, "garbage falls back");
  assert(parseMaxEstLoc("0") === DEFAULT_MAX_EST_LOC, "zero falls back");
});

test("validate honours a passed maxEstLoc", () => {
  const stories = [story({}, { "est-loc": DEFAULT_MAX_EST_LOC + 100 })];
  expectError(validate({ rfcs: [rfc()], stories }).errors, "LOC per-PR ceiling");
  expectClean(validate({ rfcs: [rfc()], stories, maxEstLoc: DEFAULT_MAX_EST_LOC + 200 }).errors);
});

if (failures.length) {
  throw new Error(`${failures.length} test(s) failed:\n  ${failures.join("\n  ")}`);
}
console.log("validate-lib: all tests passed");
