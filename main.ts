// One-Star Earth: An Alien's Verdict
// Writes a two-sentence one-star review of planet Earth, filed by a
// disappointed alien tourist, to /output/entry.txt.
//
// The review is a fixed, deterministic string: no input, no network,
// no randomness. It is written as exactly the same bytes on every run.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const REVIEW =
  "The shuttle to the surface stopped every hundred metres for unbooked passengers, and the driver took payment in paper rectangles while steering with its knees. " +
  "One star: the timetable is folklore, and I would rather walk home across the void.";

const OUT = "/output/entry.txt";

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, REVIEW, "utf8");
