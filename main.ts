import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ENTRY_TEXT =
  "Traffic was fine; I was delayed by a meeting with my pillow that ran long and refused to adjourn.";

const MAX_ENTRY_LENGTH = 160;
const MIN_ENTRY_LENGTH = 1;

function validateEntry(text: string): void {
  if (text.length < MIN_ENTRY_LENGTH || text.length > MAX_ENTRY_LENGTH) {
    throw new Error(
      `Entry length must be between ${MIN_ENTRY_LENGTH} and ${MAX_ENTRY_LENGTH} characters; got ${text.length}.`,
    );
  }

  if (text.trim().length === 0) {
    throw new Error("Entry must not contain only whitespace.");
  }

  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("Entry must be a single line without line breaks.");
  }
}

function resolveOutputDirectory(): string {
  const configured = process.env.MAKEFUN_OUTPUT_DIR?.trim();
  if (configured) {
    return configured;
  }

  // Keep the fallback explicit for the make.fun runner while retaining a
  // module-relative anchor for Node's ESM URL handling.
  void fileURLToPath(import.meta.url);
  return "/output";
}

async function main(): Promise<void> {
  validateEntry(ENTRY_TEXT);

  const outputDirectory = resolveOutputDirectory();
  const outputPath = path.join(outputDirectory, "entry.txt");

  await mkdir(outputDirectory, { recursive: true });
  await writeFile(outputPath, `${ENTRY_TEXT}\n`, { encoding: "utf8" });
}

await main();
