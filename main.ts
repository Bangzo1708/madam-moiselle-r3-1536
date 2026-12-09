import { mkdirSync, writeFileSync } from "node:fs";

// Inspired-by recreation from public notes only; not the original formula.
// Proportions are in drops (d), ordered top -> heart -> base so the
// citrus opening, rose-led floral heart, and warm patchouli base all read
// in sequence. Rose and bergamot carry the largest shares for fidelity.
const entry =
  "Inspired-by only: 100ml perfumer's alcohol. Top15d: bergamot5 mandarin4 orange3 orange-blossom3. Heart14d: Turkish rose6 jasmine4 ylang-ylang2 mimosa2. Base11d: patchouli3 vanilla3 white-musk2 vetiver1 tonka1 opoponax1. Macerate dark 4wk, shake daily wk1. Patch-test; flammable.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry);
