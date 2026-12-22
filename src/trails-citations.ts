import { execFile } from "node:child_process";
import { existsSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { promisify } from "node:util";

const CANONICAL_TRAILS_DIR = join(homedir(), "github", "blazetrailsdev", "trails");

/** The check on trails' side that reads story statuses; its path marks a trails checkout. */
const GUARD = join("scripts", "stale-story-references.ts");

const isTrailsCheckout = (dir: string): boolean =>
  existsSync(join(dir, ".git")) && existsSync(join(dir, GUARD));

/** `$TRAILS_DIR`, else the checkout around `cwd`, else the canonical clone. */
export function resolveTrailsDir(cwd = process.cwd()): string | null {
  const explicit = process.env.TRAILS_DIR?.trim();
  if (explicit) return isTrailsCheckout(explicit) ? explicit : null;
  for (let dir = resolve(cwd); ; dir = dirname(dir)) {
    if (isTrailsCheckout(dir)) return dir;
    if (dirname(dir) === dir) break;
  }
  return isTrailsCheckout(CANONICAL_TRAILS_DIR) ? CANONICAL_TRAILS_DIR : null;
}

/**
 * The stderr report for stories that just landed: each place trails'
 * `origin/main` names one, or why it could not look. Empty when nothing names
 * them. Never rejects, because a mutation that has committed must not report
 * failure over it.
 */
export async function trailsCitationReport(
  ids: string[],
  dir = resolveTrailsDir(),
): Promise<string> {
  if (dir === null)
    return "warning: no trails checkout found, so trails was not searched for citations of this story (set $TRAILS_DIR)";
  let out: string;
  try {
    // The local ref, not a fetch: a fetch alone can take longer than the verb.
    ({ stdout: out } = await promisify(execFile)(
      "git",
      ["grep", "-nIF", ...ids.flatMap((id) => ["-e", id]), "origin/main", "--"],
      { cwd: dir, maxBuffer: 64 * 1024 * 1024, timeout: 5000 },
    ));
  } catch (e) {
    const err = e as Error & { code?: number | string; killed?: boolean };
    if (err.code === 1) return ""; // git grep's "no match"
    const why = err.killed ? "git grep timed out" : err.message.trim().split("\n").at(-1);
    return `warning: could not search trails at ${dir} for citations: ${why}`;
  }
  // An id can be part of a longer one, so match it whole.
  const escaped = ids.map((id) => id.replace(/[\\^$.*+?()[\]{}|]/g, "\\$&"));
  const whole = new RegExp(`(?<![a-z0-9-])(?:${escaped.join("|")})(?![a-z0-9-])`);
  const places = out.split("\n").flatMap((l) => {
    const match = /^origin\/main:(.+?):(\d+):(.*)$/.exec(l);
    return match && whole.test(match[3]) ? [`  ${match[1]}:${match[2]}`] : [];
  });
  if (places.length === 0) return "";
  return [
    `warning: trails origin/main (as last fetched in ${dir}) still names ${ids.length > 1 ? "these stories" : "this story"}:`,
    ...places,
    `trails main will fail stale-story-references if any of these promises work in ${ids.length > 1 ? "them" : "it"}, until that citation is repointed or removed.`,
  ].join("\n");
}
