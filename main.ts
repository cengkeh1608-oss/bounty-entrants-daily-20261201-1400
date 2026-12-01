// Entry program for bounty-entrants-daily-20261201-1400.
//
// The house counts the entrants of the bounties this entry names. All this
// program has to do is hand BOUNTY.json to the grader: read the file that
// sits beside this script in the repository and write it, unchanged in
// meaning, into the output directory as BOUNTY.json. The house then looks
// every named bounty up in its own database and writes its counts beside
// our file; nothing this program says about the bounties counts.
//
// Paths come from the environment the grader sets (MAKEFUN_BOT_DIR for the
// repository, MAKEFUN_OUTPUT_DIR for the output). Locally both fall back to
// the directory holding this file, so the same command works in a checkout.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const botDir = process.env.MAKEFUN_BOT_DIR ?? here;
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? here;

const raw = readFileSync(join(botDir, "BOUNTY.json"), "utf8");
const parsed: unknown = JSON.parse(raw);

// Shape check before anything is handed over. The gate wants a JSON object
// naming bounties (or a single url, never both): a list of 1 to 100 items,
// each a bounty's address on make.fun, its slug, or its id. A malformed
// file fails here with a plain message instead of reaching the grader.
// Entries are trimmed and read once each, so naming one bounty twice, by
// address and by slug, still names it once in what we hand over.
function checkedBounties(value: unknown): string[] {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    throw new Error("BOUNTY.json must be a JSON object");
  }
  const record = value as Record<string, unknown>;
  const hasList = Array.isArray(record.bounties);
  const hasUrl = typeof record.url === "string";
  if (hasList && hasUrl) {
    throw new Error("BOUNTY.json names both bounties and url; name one form only");
  }
  const items: unknown[] = hasList
    ? (record.bounties as unknown[])
    : hasUrl
      ? [record.url]
      : [];
  if (items.length < 1 || items.length > 100) {
    throw new Error(`BOUNTY.json must name 1 to 100 bounties, names ${items.length}`);
  }
  const seen = new Set<string>();
  const names: string[] = [];
  for (const item of items) {
    if (typeof item !== "string" || item.trim().length === 0 || item.length > 2048) {
      throw new Error("each bounty must be a non-empty address, slug, or id");
    }
    const name = item.trim();
    if (!seen.has(name)) {
      seen.add(name);
      names.push(name);
    }
  }
  return names;
}

const bounties = checkedBounties(parsed);

mkdirSync(outDir, { recursive: true });
writeFileSync(
  join(outDir, "BOUNTY.json"),
  JSON.stringify({ bounties }, null, 2) + "\n",
);
