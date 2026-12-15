import { mkdirSync, writeFileSync } from "node:fs";

// One reusable formula: the LOCK paragraph never changes, only the
// bracketed slots do. Face, style, and light are locked in the same
// breath so a stranger can paste it and get Mara back every time.
const formula = [
  "LOCK (verbatim, never rewrite): Mara Venn, 34, oval face, scar through left brow, amber eyes, black bob, one silver streak, mole under right lip; never age, slim, or beautify her.",
  "STYLE+LIGHT (verbatim): flat gouache editorial, ink outlines, teal/ochre/cream only; warm window light from camera-left, soft shadow right, no neon, gloss, or flash.",
  "TEMPLATE: [LOCK] [STYLE+LIGHT] [SCENE], [ACTION], wearing [WARDROBE], medium shot, face 1/3 of frame, scar+streak visible, seed [SEED], character 0.85, style 0.6. Negative: different woman, changed hair, extra mole, new palette.",
  "SAME MARA, 3 SCENES: 1) dawn market, buying oranges, teal coat. 2) repairing a bicycle in rain, ochre scarf. 3) reading on a night train, cream sweater.",
  "CHECK: scar left brow? streak present? eyes amber? light from left? palette teal/ochre/cream? face 1/3 of frame? Any no: reroll seed only — never edit LOCK to fix drift.",
].join("\n");

// Gate guard: this competition caps the formula at 1000 characters.
if (formula.length > 1000) {
  throw new Error(`Entry is ${formula.length} characters; limit is 1000.`);
}

// The grader reads /output/entry.txt exactly as judged.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", formula, "utf8");
console.log(formula);
console.log(`(${formula.length} characters)`);
