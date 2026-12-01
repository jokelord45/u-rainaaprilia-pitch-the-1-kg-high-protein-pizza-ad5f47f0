import { mkdirSync, writeFileSync } from "node:fs";

// Pitch the 1 kg High-Protein Pizza: one short pitch for a 1 kg
// high-protein pizza recipe — what goes in it, how a whole kilo still
// lands a high protein count, and why it is worth baking.
const ENTRY =
  "A whole kilo of pizza with around 130 g of protein — and it still tastes like pizza night, not a diet. Knead 400 g strong bread flour with 200 g Greek yoghurt into a soft dough, roll it thin, and bake it crisp in a home oven at 250°C. Spread 200 g tomato passata, then 150 g low-fat mozzarella, 120 g shredded chicken breast and 50 g turkey pepperoni, plus a handful of spinach. Every slice is juicy, cheesy and properly filling: a kilo of real pizza you can eat tonight, from ingredients any supermarket sells, on a dough a first-timer can handle.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
