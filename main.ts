// Midnight toast entry: writes one recipe text for the judge.
import { existsSync, writeFileSync } from "node:fs";

const recipe = [
  "Fig-Jam Parmesan-Skirt Toast",
  "One thick slice of sourdough; four pantry ingredients: 2 tbsp fig jam, 1/4 cup grated Parmesan, 1 tbsp chopped walnuts, 1 tsp balsamic glaze.",
  "Heat a dry nonstick pan on medium. Scatter the Parmesan in a circle; when it melts into lace, press the bread on top for 60 seconds. Flip cheese-side up: the skirt is amber and shattering-crisp, fused to the crumb. Spread fig jam over the warm cheese so it loosens into a glossy pool, shower with walnuts, and thread the balsamic over everything. Sweet, salty, crunchy, molten at the edges: eat it leaning over the sink.",
].join("\n");

if (existsSync("/output")) {
  writeFileSync("/output/entry.txt", recipe + "\n");
} else {
  console.log(recipe);
}
