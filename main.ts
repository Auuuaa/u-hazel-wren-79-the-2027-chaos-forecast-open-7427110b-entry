import fs from "node:fs";
import path from "node:path";

const OUT_DIR = "/output";
const OUT_FILE = path.join(OUT_DIR, "entry.txt");

function buildForecast(): string {
  const scene = "March 2027: the food-bank queue wraps twice around the block,";
  const verdict =
    " and the ATM tells a nurse, a teacher, a trucker: 'insufficient funds.'";
  return scene + verdict;
}

// The forecast text is fixed at 132 chars with no trailing newline.
function main(): void {
  const text = buildForecast();
  if (text.length !== 132) throw new Error("forecast length changed");
  fs.mkdirSync(OUT_DIR, { recursive: true });
  fs.writeFileSync(OUT_FILE, text, { encoding: "utf8" });
}

main();
