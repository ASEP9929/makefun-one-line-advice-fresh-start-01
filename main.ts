import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Make your first step so small you cannot fail it, and let finishing it today rebuild your trust in yourself.";

mkdirSync("output", { recursive: true });
writeFileSync("output/entry.txt", entry, "utf8");
