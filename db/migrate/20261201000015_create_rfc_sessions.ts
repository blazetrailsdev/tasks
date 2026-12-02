import { Migration8 } from "../../src/migration-base.ts";

/**
 * trailmap's RFC discussion sessions (the RFC page's Session tab), one per RFC:
 * the Claude session id trailmap owns and what ringo last said of its pane.
 * RFC 0136, story `rfc-page-discussion-session-tab`.
 *
 * `state` is one of `starting` (created, no transcript yet), `live` (ringo has
 * a pane), `parked` (ringo closed the pane; the transcript is still readable)
 * and `resuming` (a message is waiting on ringo to reopen the pane). trailmap's
 * `RfcSession` model owns the list and validates it; nothing here does.
 *
 * Ingest and export never touch this table.
 */
export class CreateRfcSessions extends Migration8 {
  async change() {
    await this.createTable("rfc_sessions", (t) => {
      t.string("rfc_id", { null: false });
      t.string("session_id", { null: false });
      t.string("pane");
      t.string("state", { null: false, default: "starting" });
      t.datetime("last_dialog_at");
      t.timestamps();

      t.index(["rfc_id"], { unique: true });
    });
  }
}
