import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

process.umask(0o022);

const call =
  "Bitcoin: $41,850 at 00:00 UTC on 8 December 2026, because the $3.62B liquidation flush cleared leverage but $1.8B of weekly ETF outflows and thin weekend books keep bids under Friday's $45,028 close until the Fed clears.";

if (call.length < 1 || call.length > 280 || call.trim().length === 0) {
  throw new Error("entry text outside the 1-280 character gate");
}

const outDir = process.argv[2] || "/output";
mkdirSync(outDir, { recursive: true, mode: 0o755 });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, call + "\n", "utf8");
chmodSync(outFile, 0o644);
