// Bitcoin Closing Price on 7 December — entry program.
// Writes one exact BTC/USD price call for the Binance BTC/USDT daily
// close on 7 December 2026 plus one sentence of concrete reasoning
// (1-240 characters, one line) to /output/entry.txt.
// The call: $44,000 — after the post-quantum panic drove price to a
// $42,000 low on 4 Dec, dip buyers lift it toward $45,000, but the
// bounce stalls under that broken support as selling eases without
// fresh bids. Researched 6 Dec 2026 ~00:10 UTC: BTC ~$43,170, down
// from a ~$59,700 close on 2 Dec, $42,000 low on 4 Dec, ~$45,000
// close on 5 Dec.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "BTC $44,000 at the 7 Dec Binance daily close. After the post-quantum panic drove price to a $42,000 low on 4 Dec, dip buyers lift it toward $45,000, but the bounce stalls under that broken support as selling eases without fresh bids.";

// The sealed scorer only accepts 1-240 characters of non-whitespace
// text on exactly one line. Validate before writing so a bad line
// fails loudly here instead of silently scoring 0.
function validateLine(line: string): void {
  if (line.length < 1 || line.length > 240) {
    throw new Error(
      `entry line must be 1-240 characters, got ${line.length}`,
    );
  }
  if (line.trim().length === 0) {
    throw new Error("entry line must not be whitespace only");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry line must be exactly one line (no newline)");
  }
  if (line !== line.trim()) {
    throw new Error("entry line must not have leading or trailing space");
  }
  // The judge needs one exact price call for the named day: the first
  // $-amount is the call price, and it must not be written as a range.
  if (!line.includes("7 Dec")) {
    throw new Error("entry line must name the target day 7 Dec");
  }
  // The reasoning sentence must name a concrete level behind the call
  // (the brief asks for a level, catalyst, flow or pattern), not a
  // vague mood: it must cite the $42,000 low or the $45,000 support.
  if (!line.includes("$42,000") && !line.includes("$45,000")) {
    throw new Error("entry line must name a concrete level ($42,000 low or $45,000 support)");
  }
  const firstPrice = line.match(/\$\d[\d,]*/);
  if (!firstPrice || /-\s*\$/.test(line.slice(firstPrice.index ?? 0))) {
    throw new Error("entry line must make one definite price call");
  }
}

validateLine(LINE);

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
