if (process.argv[2] === "where") {
  (await import("./where.js")).where();
} else {
  await import("./cli.js");
}
