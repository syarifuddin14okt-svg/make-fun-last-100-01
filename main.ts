import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revision: replaced the vague ticket-and-meal draft with an exact $63/$27/$10
// split and a concrete apology at her table instead of by text, so every
// dollar is accounted for and the confession lands in one read.
const line =
  "I'd spend $63 on the overnight train home, $27 on groceries to cook my mum's soup, and $10 on flowers—because I've been too proud to visit broke, and she should hear I'm sorry at her table, not by text.";

if (!line.trim() || line.includes("\n") || line.includes("\r") || line.length > 280) {
  throw new Error(`Invalid entry: ${line.length} characters`);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), line, "utf8");
console.log(`Wrote entry.txt (${line.length} characters)`);
