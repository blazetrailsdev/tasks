// Shared helpers for build-index.mjs and validate.mjs.
import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import yaml from "js-yaml";

export const REPO_ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
// RFCs live under rfcs/ inside the tasks repo; the repo root holds the
// generated indices (index.md/json, search.json) and tooling.
export const RFCS_ROOT = join(REPO_ROOT, "rfcs");

// 0000-template/ is the literal starter directory — copy-this content
// with placeholder frontmatter that intentionally fails validation. It is
// the ONLY 0000-* dir excluded from index generation and validation.
//
// Two dir shapes count as RFCs: numbered `NNNN-slug` (merged, on main) and
// `0000-slug` placeholders (unnumbered, live on a PR branch). `0000-` is the
// "number not yet assigned" sentinel — it never collides with the `draft`
// lifecycle *status*, which the legacy `draft-slug` prefix did. Including
// placeholders means CI validates + indexes them before merge;
// `finalize-rfc.mjs` swaps `0000` for the assigned number (`0000-slug` →
// `NNNN-slug`) at merge time. Legacy `draft-slug` is still accepted so any
// in-flight pre-convention PR keeps working until it finalizes.
export const RFC_DIR_RE = /^(?!0000-template$)(?:\d{4}|draft)-[a-z0-9][a-z0-9-]*$/;
const STORY_FILE_RE = /^[a-z0-9][a-z0-9-]*\.md$/;

export const RFC_STATUSES = ["draft", "active", "closed", "postponed", "superseded", "backlog"];
export const STORY_STATUSES = [
  "draft",
  "ready",
  "claimed",
  "in-progress",
  "done",
  "blocked",
  "closed",
];

export function parseFrontmatter(filePath) {
  const text = readFileSync(filePath, "utf8");
  const match = text.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!match) return { frontmatter: null, body: text, lines: text.split("\n").length, raw: text };
  return {
    frontmatter: yaml.load(match[1]) ?? {},
    body: match[2],
    lines: text.split("\n").length,
    raw: text,
  };
}

// `rfcsRoot` lets a caller load a tree other than this checkout's (the CLI's
// scratch worktree). `parseStory(file)` false skips parsing that story file:
// it is listed in `unparsed` as `{ id, rfc, file }` instead of `stories`, which
// is all the cross-story checks (duplicate ids, dep references) need of it.
export function loadAll(rfcsRoot = RFCS_ROOT, { parseStory = () => true } = {}) {
  const rfcs = [];
  const stories = [];
  const unparsed = [];
  for (const name of readdirSync(rfcsRoot)) {
    if (!RFC_DIR_RE.test(name)) continue;
    const rfcDir = join(rfcsRoot, name);
    if (!statSync(rfcDir).isDirectory()) continue;
    const readme = join(rfcDir, "README.md");
    let rfcEntry = null;
    try {
      const { frontmatter, body, lines, raw } = parseFrontmatter(readme);
      rfcEntry = { dir: name, file: readme, frontmatter, body, lines, raw };
      rfcs.push(rfcEntry);
    } catch (err) {
      rfcs.push({
        dir: name,
        file: readme,
        frontmatter: null,
        body: "",
        lines: 0,
        error: err.message,
      });
      continue;
    }
    const storiesDir = join(rfcDir, "stories");
    let entries;
    try {
      entries = readdirSync(storiesDir);
    } catch {
      continue;
    }
    for (const fname of entries) {
      if (!STORY_FILE_RE.test(fname)) continue;
      const file = join(storiesDir, fname);
      const id = fname.slice(0, -3);
      if (!parseStory(file)) {
        unparsed.push({ id, rfc: name, file });
        continue;
      }
      try {
        const { frontmatter, body, lines } = parseFrontmatter(file);
        stories.push({ id, rfc: name, file, frontmatter, body, lines });
      } catch (err) {
        stories.push({
          id,
          rfc: name,
          file,
          frontmatter: null,
          body: "",
          lines: 0,
          error: err.message,
        });
      }
    }
  }
  return { rfcs, stories, unparsed };
}

export function firstHeading(body) {
  const m = body.match(/^#+\s+(.+)$/m);
  return m ? m[1].trim() : "";
}

// Cap on how many paths one story contributes. Measured over all 6,202
// stories: median 1, p90 3, p99 6, max 31 — only 4 stories (0.06%) exceed 20.
// The cap bounds a pathological body without truncating real data.
const MAX_STORY_PATHS = 20;
const STORY_PATH_RE = /(?:packages|scripts)\/[A-Za-z0-9._/-]*\.(?:tsx|ts|mjs|js)\b/g;

// The trails files a story body cites, derived from the prose — never
// authored. `vendor/` hits are Rails anchors, not trails work surface.
export function extractStoryPaths(body) {
  const found = new Set();
  for (const match of body.matchAll(STORY_PATH_RE)) {
    const path = match[0];
    if (path.includes("vendor/")) continue;
    found.add(path);
  }
  return [...found].sort().slice(0, MAX_STORY_PATHS);
}

export function relPath(absolute) {
  return absolute.startsWith(REPO_ROOT + "/") ? absolute.slice(REPO_ROOT.length + 1) : absolute;
}
