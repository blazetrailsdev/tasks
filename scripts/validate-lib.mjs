// Core validation logic for tasks-repo content, as a pure function over
// already-loaded in-memory state: frontmatter schemas, dep graph, ID
// uniqueness, cluster references, and the file-size cap.
//
// `validate({ rfcs, stories })` takes the shape returned by `loadAll()`
// (lib.mjs) and returns `{ errors: string[] }` with no process.exit /
// console side effects, so CLI mutation commands can run it against
// post-mutation state and abort cleanly before committing. The CLI entry
// (validate.mjs) is a thin wrapper that loads, prints, and sets exit code.
import { extractStoryPaths, relPath, RFC_STATUSES, STORY_STATUSES } from "./lib.mjs";

export const MAX_LINES = 2000;

// Upper bound on a story's `est-loc`. This mirrors btwhooks' PR_MAX_LOC — the
// per-PR ceiling stated to worker agents in their "Hard rules" block — because
// a story estimated above it cannot ship as the single PR the workflow
// requires. It is NOT an independent rule this repo gets to set: when
// PR_MAX_LOC is retuned, this follows, and the two drifting apart is the bug
// this constant exists to make visible (it sat at 500 for a while after the
// ceiling moved to 700, and at 800 after it moved to 1000, rejecting stories
// the workers could have shipped).
//
// Only checked on a story that still has to SHIP as that single PR — `draft`
// and `ready` (and every in-flight status in between). A `done`/`closed`
// story's `est-loc` is a historical estimate, not a claim about tomorrow's PR:
// `strip-freeform-comments-ar-remaining-dirs` shipped as one deliberate 9000
// LOC sweep (PR #7195) and the ceiling has nothing left to say about it.
//
// The live value is btwhooks' `PR_MAX_LOC` env var. This module stays pure (no
// `process.*`), so each CLI entry point reads the env var with
// `parseMaxEstLoc(process.env.PR_MAX_LOC)` and passes the result in as
// `maxEstLoc`. When the env var is unset (CI, local runs), the ceiling falls
// back to DEFAULT_MAX_EST_LOC, btwhooks' current value.
export const DEFAULT_MAX_EST_LOC = 1000;
export const MAX_EST_LOC = DEFAULT_MAX_EST_LOC;
export function parseMaxEstLoc(raw) {
  if (raw === undefined || raw === null || raw === "") return DEFAULT_MAX_EST_LOC;
  const n = Number(raw);
  return Number.isInteger(n) && n > 0 ? n : DEFAULT_MAX_EST_LOC;
}

// An RFC may lift that ceiling for its own stories with `max-est-loc: N` in its
// README frontmatter. It is an owner decision recorded where the stories live,
// for an RFC whose stories are cut as working increments rather than
// ceiling-sized slices (the first one: the Ruby-to-TS generator, "delivered
// working more than shipped small", 2026-10-07). The override has to be
// honoured by the worker's PR ceiling too — the RFC README says so in its own
// section — or the story still cannot ship as one PR.
export function estLocCeiling(parent, maxEstLoc = DEFAULT_MAX_EST_LOC) {
  const override = parent?.frontmatter?.["max-est-loc"];
  return Number.isInteger(override) && override > maxEstLoc ? override : maxEstLoc;
}

// Numeric-prefix pairs that legitimately share a four-digit prefix and predate
// the duplicate-prefix guard below. Each entry is the shared prefix; the two
// dirs were finalized concurrently before finalize-rfc.mjs serialized number
// assignment, so neither can be renumbered without rewriting cross-references.
// The guard still protects every *future* finalize — only these grandfathered
// pairs are waived. Keep this list from growing: a new collision is a bug in
// the finalize flow, not a candidate for this allowlist.
export const DUP_PREFIX_ALLOWLIST = new Set(["0022"]);

// created/updated are calendar dates (YYYY-MM-DD). js-yaml's default schema
// coerces an unquoted date-only scalar (`updated: 2026-06-13`) into a JS Date
// at UTC midnight, while the template's literal `YYYY-MM-DD` placeholder — and
// any malformed/quoted value — stays a string. A field is valid iff it is a
// YYYY-MM-DD string OR a Date with a zero UTC time-of-day (a pure calendar
// date): this rejects the unfilled placeholder and a full datetime
// (`2026-06-13T10:00:00Z` carries a time component) while accepting every real
// date-only entry.
function isYmdDate(value) {
  if (value instanceof Date) {
    if (Number.isNaN(value.getTime())) return false;
    return (
      value.getUTCHours() === 0 &&
      value.getUTCMinutes() === 0 &&
      value.getUTCSeconds() === 0 &&
      value.getUTCMilliseconds() === 0
    );
  }
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value);
}

// A non-active parent RFC overrides its stories' queue status: a `ready`
// story under a draft/postponed/superseded/closed (or unknown) RFC must never
// surface as claimable to ANY consumer — index.json readers, the spawn loop,
// the backlog dashboard, `pnpm tasks list`. build-index.mjs emits this derived
// value as the story's `status` (preserving the authored value as
// `raw_status`), so the downgrade happens once at the authoritative source
// instead of in every reader. Only `ready` downgrades: in-flight/terminal
// statuses (claimed, in-progress, done, blocked, closed) record facts, not
// claimability, and pass through as authored. `draft` is the target because it
// is the existing pre-work, not-claimable queue state — reactivating the RFC
// and rebuilding the index restores `ready` with no story-file edits.
export function effectiveStoryStatus(rfcStatus, storyStatus) {
  if (storyStatus === "ready" && rfcStatus !== "active") return "draft";
  return storyStatus;
}

// Reference + cycle checks over the story dep graph, factored out so the full
// validator and the CLI's set-deps pre-commit guard share one traversal rather
// than maintaining drifting copies of the WHITE/GRAY/BLACK DFS.
//
// Inputs are graph accessors so a caller can run it against either the whole
// index (validate.mjs, seeding from every story) or a single post-edit node
// (cli.ts set-deps, seeding from just the edited id with its deps overridden):
//   storyIds    Set<string>       known story ids (for `deps` resolution)
//   rfcIds      Set<string>       known rfc ids (for `deps-rfc` resolution)
//   depsOf      (id) => string[]  a story's `deps` edges
//   depsRfcOf   (id) => string[]  a story's `deps-rfc` edges (optional)
//   seeds       Iterable<string>  story ids to walk references and seed the DFS from
//
// Returns structured violations — no file attribution or message formatting, so
// each caller renders them in its own voice:
//   refViolations [{ from, dep, kind: "dep" | "deps-rfc" }]  // in seed order, deps then deps-rfc per story
//   cycles        [string[]]                                  // each path ends at its repeated node, in DFS-discovery order
export function checkDepGraph({ storyIds, rfcIds, depsOf, depsRfcOf, seeds }) {
  const seedList = [...seeds];
  const refViolations = [];
  for (const from of seedList) {
    for (const dep of depsOf(from)) {
      if (!storyIds.has(dep)) refViolations.push({ from, dep, kind: "dep" });
    }
    for (const dep of depsRfcOf?.(from) ?? []) {
      if (!rfcIds.has(dep)) refViolations.push({ from, dep, kind: "deps-rfc" });
    }
  }

  const WHITE = 0,
    GRAY = 1,
    BLACK = 2;
  const color = new Map();
  const cycles = [];
  const visit = (id, stack) => {
    if (color.get(id) === GRAY) {
      cycles.push([...stack, id]);
      return;
    }
    if (color.get(id) === BLACK) return;
    color.set(id, GRAY);
    for (const dep of depsOf(id)) if (storyIds.has(dep)) visit(dep, [...stack, id]);
    color.set(id, BLACK);
  };
  for (const id of seedList) visit(id, []);

  return { refViolations, cycles };
}

// A story counts as terminal-complete when it is `done` (shipped) OR `closed`
// (abandoned/superseded) — shared between the RFC-closure check below and the
// est-loc ceiling check, which both stop caring about a story once its fate is
// settled.
const isTerminal = (status) => status === "done" || status === "closed";

// An RFC whose status says its work is over: it may hold no unfinished story.
// `draft`, `postponed` and `backlog` RFCs hold work that is not yet scheduled.
export const rfcIsOver = (status) => status === "closed" || status === "superseded";

// Every rule that judges one story file on its own, given its parent RFC and
// the file already holding its id, if another one does. Shared by the whole-tree
// validate() below and validateStoryFile(), the CLI's authoring guard, so the
// guard runs exactly the rules CI runs.
function checkStory(s, { parent, duplicateOf, err, maxEstLoc = DEFAULT_MAX_EST_LOC }) {
  if (s.lines > MAX_LINES) err(s.file, `exceeds ${MAX_LINES}-line cap (${s.lines})`);
  if (duplicateOf) err(s.file, `duplicate story id "${s.id}" (already used by ${duplicateOf})`);
  const fm = s.frontmatter ?? {};
  for (const key of ["title", "status", "rfc", "cluster", "deps", "est-loc", "claim"]) {
    if (fm[key] === undefined) err(s.file, `missing required frontmatter: ${key}`);
  }
  // claim must be the unclaimed sentinel (null) or a claim timestamp (string).
  // Absence is caught above; a present-but-mistyped claim would make the CLI's
  // claimState misread the story (a missing claim reads as already-claimed).
  if (fm.claim !== undefined && fm.claim !== null && typeof fm.claim !== "string") {
    err(s.file, `claim must be null or a timestamp string`);
  }
  if (fm.status && !STORY_STATUSES.includes(fm.status)) {
    err(s.file, `invalid status "${fm.status}" — expected one of ${STORY_STATUSES.join(", ")}`);
  }
  if (fm.rfc && fm.rfc !== s.rfc)
    err(s.file, `rfc field "${fm.rfc}" must match parent dir "${s.rfc}"`);
  if (parent && fm.cluster) {
    const clusters = parent.frontmatter?.clusters ?? [];
    if (!clusters.includes(fm.cluster)) {
      err(
        s.file,
        `cluster "${fm.cluster}" not declared in ${s.rfc}/README.md clusters: [${clusters.join(", ")}]`,
      );
    }
  }
  // packages: optional, and when present must name packages the parent RFC
  // already declares — same containment rule as `cluster` above. Absent means
  // "inherit the RFC's list" (that fallback is a display concern, not stored).
  if (fm.packages !== undefined && fm.packages !== null) {
    if (!Array.isArray(fm.packages)) err(s.file, `packages must be an array`);
    else if (fm.packages.some((p) => typeof p !== "string"))
      err(s.file, `packages must be an array of strings`);
    else if (parent) {
      const declared = parent.frontmatter?.packages ?? [];
      for (const p of fm.packages) {
        if (!declared.includes(p)) {
          err(
            s.file,
            `package "${p}" not declared in ${s.rfc}/README.md packages: [${declared.join(", ")}]`,
          );
        }
      }
    }
  }
  if (fm.deps && !Array.isArray(fm.deps)) err(s.file, `deps must be an array`);
  if (fm["deps-rfc"] && !Array.isArray(fm["deps-rfc"])) err(s.file, `deps-rfc must be an array`);
  if (fm["est-loc"] !== null && fm["est-loc"] !== undefined) {
    if (!Number.isInteger(fm["est-loc"])) err(s.file, `est-loc must be integer or null`);
    else if (fm["est-loc"] > estLocCeiling(parent, maxEstLoc) && !isTerminal(fm.status))
      err(
        s.file,
        `est-loc ${fm["est-loc"]} exceeds the ${estLocCeiling(parent, maxEstLoc)} LOC per-PR ceiling` +
          (estLocCeiling(parent, maxEstLoc) > maxEstLoc ? ` (${s.rfc} max-est-loc)` : ""),
      );
  }
  // priority: optional integer; lower = higher ready-queue priority (absent = unprioritized)
  if (fm.priority != null && (!Number.isInteger(fm.priority) || fm.priority < 0)) {
    err(s.file, `priority must be a non-negative integer or absent`);
  }
  // pr: `repo#N` — the same shape as src/pr-ref.ts's PR_REF_RE. A bare
  // number is refused: it cannot say which repo's PR it is.
  if (
    fm.pr != null &&
    !(typeof fm.pr === "string" && /^[a-z0-9][a-z0-9._-]*#[1-9]\d*$/.test(fm.pr))
  ) {
    err(s.file, `pr must be repo#N, e.g. trails#7228 (got ${JSON.stringify(fm.pr)})`);
  }
  for (const key of ["created", "updated"]) {
    if (fm[key] != null && !isYmdDate(fm[key])) {
      err(s.file, `${key} must be a YYYY-MM-DD date (got ${JSON.stringify(fm[key])})`);
    }
  }

  // Cross-field lifecycle invariants. Each field is already validated in
  // isolation above (type/enum); here we enforce their *joint* validity so a
  // hand-edit, crashed agent, or `--force` flip can't leave a story in a
  // self-contradictory state that the per-field checks wave through. The
  // shape mirrors exactly what the CLI's lifecycle verbs stamp (claim sets
  // claim+assignee; in-progress/done stamp pr; block stamps blocked-by; the
  // unblock path clears claim/assignee/pr/blocked-by back to the ready shape).
  //
  // `ready` with un-`done` deps is deliberately NOT an error: the CLI treats
  // `ready` as "specified and open for pickup" and filters *claimability* by
  // dep status (scripts/tasks/cli.ts `ready()`), so a ready story whose deps
  // are still open is legal — it just won't surface in the ready queue yet.
  // `done` with a null `pr` is likewise legal: a story can be completed
  // before anyone reaches it (no PR of its own), the validate-clean path the
  // CLI's done-without-PR escape hatch records.
  switch (fm.status) {
    case "draft":
    case "ready":
      for (const key of ["claim", "assignee", "pr"]) {
        if (fm[key] != null)
          err(
            s.file,
            `status: ${fm.status} must have null ${key} (got ${JSON.stringify(fm[key])})`,
          );
      }
      break;
    case "claimed":
      if (!fm.claim) err(s.file, `status: claimed requires a claim timestamp`);
      if (!fm.assignee) err(s.file, `status: claimed requires an assignee`);
      break;
    case "in-progress":
      if (!fm.claim) err(s.file, `status: in-progress requires a claim timestamp`);
      if (!fm.assignee) err(s.file, `status: in-progress requires an assignee`);
      if (fm.pr == null) err(s.file, `status: in-progress requires a pr`);
      break;
    case "blocked":
      if (!fm["blocked-by"]) err(s.file, `status: blocked requires blocked-by`);
      break;
    // `closed` is terminal for a story that will never ship code (superseded /
    // abandoned / won't-do). Closing REQUIRES a reason, the way `blocked`
    // requires `blocked-by`; the `closed-reason` cross-check below rejects it
    // on any non-closed story.
    case "closed":
      if (!fm["closed-reason"]) err(s.file, `status: closed requires closed-reason`);
      break;
    // `done` is intentionally not shape-constrained: it may carry a full
    // claim/assignee/pr (normally worked) or have them all null (completed
    // before anyone reached it — the done-without-PR path), so requiring
    // either would reject a legitimate state. Only `blocked-by` is policed
    // for done, by the cross-status check below.
    case "done":
      break;
  }
  if (fm.status !== "blocked" && fm["blocked-by"] != null) {
    err(
      s.file,
      `blocked-by is set but status is "${fm.status}" — only blocked stories carry blocked-by`,
    );
  }
  if (fm.status !== "closed" && fm["closed-reason"] != null) {
    err(
      s.file,
      `closed-reason is set but status is "${fm.status}" — only closed stories carry closed-reason`,
    );
  }
}

// A story's packages by the first rule that names any (RFC 0222, "Story →
// package attribution"): its own `packages`, else the `<pkg>` of each
// `packages/<pkg>/…` path its body cites, else its RFC's `packages` when that
// lists exactly one. Mirrors trailmap's `packageAttribution` over markdown.
export function packageAttribution(story, rfcPackages) {
  const own = story.frontmatter?.packages ?? [];
  if (own.length > 0) return own;
  const fromPaths = new Set();
  for (const storyPath of extractStoryPaths(story.body ?? "")) {
    const pkg = /^packages\/([^/]+)\//.exec(storyPath)?.[1];
    if (pkg !== undefined) fromPaths.add(pkg);
  }
  if (fromPaths.size > 0) return [...fromPaths];
  const rfcList = rfcPackages.get(story.rfc) ?? [];
  return rfcList.length === 1 ? rfcList : [];
}

export const UNATTRIBUTED_RULE =
  "list the packages whose files it cites; root tooling (scripts/, .github/, eslint/) is `scripts`; " +
  "a trailmap or tasks story lists the trails packages it exercises " +
  "(rule from backfill-story-packages-on-open-stories)";

// A closed or done story is touched by its closing edit; it is not backlog.
const TERMINAL_STORY_STATUSES = new Set(["done", "closed"]);

// Warnings, not errors: a story that genuinely touches no package may merge.
// `changed` is the set of story files added or modified relative to origin/main.
export function unattributedWarnings({ rfcs, stories, changed }) {
  const rfcPackages = new Map(rfcs.map((r) => [r.dir, r.frontmatter?.packages ?? []]));
  const warnings = [];
  for (const s of stories) {
    if (s.error || !changed.has(relPath(s.file))) continue;
    if (TERMINAL_STORY_STATUSES.has(s.frontmatter?.status)) continue;
    if (packageAttribution(s, rfcPackages).length > 0) continue;
    warnings.push(`${relPath(s.file)}: no package attribution; ${UNATTRIBUTED_RULE}`);
  }
  return warnings;
}

export function validate({ rfcs, stories, maxEstLoc = DEFAULT_MAX_EST_LOC }) {
  const errors = [];
  const err = (file, msg) => errors.push(`${relPath(file)}: ${msg}`);

  const rfcById = new Map();
  for (const r of rfcs) {
    if (r.error) {
      err(r.file, `failed to parse: ${r.error}`);
      continue;
    }
    if (r.lines > MAX_LINES) err(r.file, `exceeds ${MAX_LINES}-line cap (${r.lines})`);
    const fm = r.frontmatter ?? {};
    for (const key of ["rfc", "title", "status", "created", "updated", "owner", "clusters"]) {
      if (fm[key] == null) err(r.file, `missing required frontmatter: ${key}`);
    }
    if (fm.rfc && fm.rfc !== r.dir) err(r.file, `rfc field "${fm.rfc}" must match dir "${r.dir}"`);
    if (fm.status && !RFC_STATUSES.includes(fm.status)) {
      err(r.file, `invalid status "${fm.status}" — expected one of ${RFC_STATUSES.join(", ")}`);
    }
    if (fm.status === "superseded" && !fm["superseded-by"]) {
      err(r.file, `status: superseded requires superseded-by`);
    }
    if (fm.clusters && !Array.isArray(fm.clusters)) err(r.file, `clusters must be an array`);
    if (fm.packages && !Array.isArray(fm.packages)) err(r.file, `packages must be an array`);
    if (fm["max-est-loc"] != null) {
      if (!Number.isInteger(fm["max-est-loc"]) || fm["max-est-loc"] <= maxEstLoc) {
        err(r.file, `max-est-loc must be an integer above the ${maxEstLoc} default ceiling`);
      }
    }
    for (const key of ["created", "updated"]) {
      if (fm[key] != null && !isYmdDate(fm[key])) {
        err(r.file, `${key} must be a YYYY-MM-DD date (got ${JSON.stringify(fm[key])})`);
      }
    }
    rfcById.set(r.dir, r);
  }

  // Two RFC dirs sharing a four-digit numeric prefix collide in every
  // number-keyed reference (index ordering, "RFC 0022" prose). finalize-rfc.mjs
  // is meant to hand out a unique number per merge; a duplicate means that
  // serialization slipped, so flag it — except the grandfathered pairs above.
  // `0000-` is the unnumbered placeholder, not a number: a PR may carry several
  // (e.g. a meta RFC plus its children), and auto-finalize-rfc numbers each in
  // turn at merge, so placeholders never collide once numbered.
  const prefixDirs = new Map();
  for (const r of rfcs) {
    const m = r.dir.match(/^(\d{4})-/);
    if (!m || m[1] === "0000") continue;
    (prefixDirs.get(m[1]) ?? prefixDirs.set(m[1], []).get(m[1])).push(r);
  }
  for (const [prefix, group] of prefixDirs) {
    if (group.length > 1 && !DUP_PREFIX_ALLOWLIST.has(prefix)) {
      for (const r of group) {
        err(
          r.file,
          `duplicate RFC numeric prefix "${prefix}" (shared with ${group
            .filter((g) => g !== r)
            .map((g) => g.dir)
            .join(", ")})`,
        );
      }
    }
  }

  // Resolve superseded-by pointers
  for (const r of rfcs) {
    const target = r.frontmatter?.["superseded-by"];
    if (target && !rfcById.has(target)) {
      err(r.file, `superseded-by "${target}" does not exist`);
    }
  }

  const storyById = new Map();
  const seenIds = new Map();
  for (const s of stories) {
    if (s.error) {
      err(s.file, `failed to parse: ${s.error}`);
      continue;
    }
    checkStory(s, { parent: rfcById.get(s.rfc), duplicateOf: seenIds.get(s.id), err, maxEstLoc });
    if (!seenIds.has(s.id)) seenIds.set(s.id, relPath(s.file));
    storyById.set(s.id, s);
  }

  // Validate deps & deps-rfc references and detect cycles via the shared
  // graph check (also used by the CLI's set-deps pre-commit guard).
  const { refViolations, cycles } = checkDepGraph({
    storyIds: new Set(storyById.keys()),
    rfcIds: new Set(rfcById.keys()),
    depsOf: (id) => storyById.get(id).frontmatter?.deps ?? [],
    depsRfcOf: (id) => storyById.get(id).frontmatter?.["deps-rfc"] ?? [],
    seeds: storyById.keys(),
  });
  for (const { from, dep, kind } of refViolations) {
    err(storyById.get(from).file, `${kind} "${dep}" does not exist`);
  }
  for (const cycle of cycles) {
    // The repeated node (last element) is where validate.mjs historically
    // attributed the cycle error.
    err(storyById.get(cycle[cycle.length - 1]).file, `dep cycle detected: ${cycle.join(" → ")}`);
  }

  // A `closed` or `superseded` RFC asserts its work is over. An *open* story
  // under one is a drift the per-field checks miss — either the RFC was ended
  // prematurely or the story outlived it — and effectiveStoryStatus makes that
  // story unclaimable without a word. A story counts as terminal-complete
  // when it is `done` (shipped) OR `closed` (abandoned/superseded); both are
  // legitimate final states there. Group stories by parent and flag any such
  // RFC with a still-open child.
  const storiesByRfc = new Map();
  for (const s of storyById.values()) {
    (storiesByRfc.get(s.rfc) ?? storiesByRfc.set(s.rfc, []).get(s.rfc)).push(s);
  }
  for (const r of rfcs) {
    const status = r.frontmatter?.status;
    if (!rfcIsOver(status)) continue;
    const open = (storiesByRfc.get(r.dir) ?? []).filter((s) => !isTerminal(s.frontmatter?.status));
    for (const s of open) {
      err(
        r.file,
        `status: ${status} but story "${s.id}" is "${s.frontmatter?.status}", not done or closed`,
      );
    }
  }

  return { errors };
}

// validate()'s story rules, scoped to ONE story file: the guard `tasks new`
// runs on the file it just wrote, before committing it, so a story that would
// red `pnpm validate` on main is refused instead of pushed.
//
// `others` is every other story file as `{ id, rfc }` (loadAll's `unparsed`): the
// duplicate-id and dep-reference checks need their ids, never their bodies,
// which is what keeps this cheap next to a whole-tree validate(). Returns bare
// messages — the caller knows which file they are about.
export function validateStoryFile({ rfcs, story, others, maxEstLoc = DEFAULT_MAX_EST_LOC }) {
  const errors = [];
  const err = (_file, msg) => errors.push(msg);
  if (story.error) {
    err(story.file, `failed to parse: ${story.error}`);
    return { errors };
  }
  const parent = rfcs.find((r) => r.dir === story.rfc && !r.error);
  const dup = others.find((o) => o.id === story.id);
  const duplicateOf = dup && `rfcs/${dup.rfc}/stories/${dup.id}.md`;
  checkStory(story, { parent, duplicateOf, err, maxEstLoc });

  // A file no other story depends on cannot close a cycle, so walking only its
  // own edges is complete; a self-dep is the one cycle it can form.
  const deps = Array.isArray(story.frontmatter?.deps) ? story.frontmatter.deps : [];
  const depsRfc = Array.isArray(story.frontmatter?.["deps-rfc"])
    ? story.frontmatter["deps-rfc"]
    : [];
  const { refViolations, cycles } = checkDepGraph({
    storyIds: new Set([story.id, ...others.map((o) => o.id)]),
    rfcIds: new Set(rfcs.filter((r) => !r.error).map((r) => r.dir)),
    depsOf: (id) => (id === story.id ? deps : []),
    depsRfcOf: (id) => (id === story.id ? depsRfc : []),
    seeds: [story.id],
  });
  for (const { dep, kind } of refViolations) err(story.file, `${kind} "${dep}" does not exist`);
  for (const cycle of cycles) err(story.file, `dep cycle detected: ${cycle.join(" → ")}`);

  return { errors };
}
