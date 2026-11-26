// Everyday Wonder — u-pangg7-everyday-wonder-two-days-to-find-the-line-970432d3
// Writes one everyday-wonder line (1-200 chars) to /output/entry.txt.
import { mkdirSync, writeFileSync } from "node:fs";

const LIMIT = 200;
const wonder =
  "Your morning coffee is the same water dinosaurs drank, heated by a star eight minutes away, poured by a species that invented both the mug and the Monday.";

const errors: string[] = [];
if (wonder.trim().length === 0) errors.push("blank");
if (wonder.length > LIMIT) errors.push(`too long: ${wonder.length}`);
if (wonder.includes("\n")) errors.push("not one line");
if (errors.length > 0) throw new Error(errors.join("; "));
if (!/star|water|dinosaur|coffee|morning|mug/i.test(wonder)) {
  throw new Error("wonder line should name something ordinary made strange");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", wonder, "utf8");
console.log(`wrote ${wonder.length} chars to /output/entry.txt`);
