/**
 * The RFCs the package RFCs replaced (RFC 0382): five surfaced-deviations
 * buckets, and 0123, the holding RFC that parked blocked stories from every
 * package.
 *
 * They stay `active` until their last stories finish or move, so the
 * terminal-RFC checks in `tasks new` and `tasks rehome` let new stories in.
 * Only those two verbs refuse them: every status verb must keep working on the
 * stories still there.
 */
import { VerbExit } from "./db.js";
import { Rfc } from "./models/index.js";

export const RETIRED_BUCKETS = new Set([
  "0123-blocked-convergence-holding",
  "0141-actionpack-surfaced-deviations",
  "0142-trailties-surfaced-deviations",
  "0154-ruby-compat-surfaced-deviations",
  "0158-activesupport-assertion-surfaced-port-bugs",
  "0189-activerecord-surfaced-deviations",
]);

/** How to find a package's RFC when the story's package is not known. */
export const FIND_PACKAGE_RFC =
  "the package RFC of the package it is about:\n" +
  "  the RFC with `status: backlog` in `rfcs/<number>-<package>`";

/**
 * Refuse (`VerbExit`) a retired bucket as a destination, naming the package RFC
 * of each of `packages` that has one.
 */
export async function refuseRetiredBucket(rfcSlug: string, packages: string[]): Promise<void> {
  if (!RETIRED_BUCKETS.has(rfcSlug)) return;
  const backlogs = (await Rfc.where({ status: "backlog" }).pluck("id")).map(String);
  const homes = [...new Set(packages)].flatMap((p) => backlogs.filter((id) => id.slice(5) === p));
  console.error(
    `error: RFC ${rfcSlug} is retired — it takes no new stories.\n` +
      `  Use the best-fit active RFC, else ` +
      (homes.length > 0 ? `the package RFC: ${homes.join(", ")}` : FIND_PACKAGE_RFC) +
      `.`,
  );
  throw new VerbExit(1);
}
