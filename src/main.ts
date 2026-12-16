// bin/tasks' entry. `where` is answered before cli.ts (and the ActiveRecord it
// loads, ~1s) is imported, since agents call it to orient and it reads no db.
if (process.argv[2] === "where") {
  (await import("./where.js")).where();
} else {
  await import("./cli.js");
}
