import { Migration8 } from "../../src/migration-base.ts";

/**
 * A parked RFC session's last screen: the rendered pane ringo captured just
 * before it parked, which trailmap's Session tab shows under a paused pill
 * instead of a blank screen. trailmap writes it; ingest and export never
 * touch this table.
 */
export class AddLastScreenToRfcSessions extends Migration8 {
  async change() {
    await this.addColumn("rfc_sessions", "last_screen", "text");
  }
}
