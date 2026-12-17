// node ops/cost-report.js ops/sample-bill.csv 8000
// Adds up spend per team, shows spend nobody owns, and fails if the budget is passed.
import { readFileSync } from "node:fs";

const [file, budget] = [process.argv[2], Number(process.argv[3])];
const rows = readFileSync(file, "utf8").trim().split("\n").slice(1).map((l) => l.split(","));
const perTeam = {};
let total = 0;
for (const [, team, eur] of rows) {
  const owner = team || "NO OWNER";
  perTeam[owner] = (perTeam[owner] ?? 0) + Number(eur);
  total += Number(eur);
}
for (const [team, eur] of Object.entries(perTeam).sort((a, b) => b[1] - a[1])) {
  console.log(`${team.padEnd(10)} EUR ${String(eur).padStart(5)}  ${((eur / total) * 100).toFixed(0)}%`);
}
console.log(`total      EUR ${total} of EUR ${budget} budget`);
process.exit(total > budget ? 1 : 0);
