import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const sourcePath = join(botDir, "POSTS.json");
const parsed = JSON.parse(readFileSync(sourcePath, "utf8")) as {
  posts?: unknown;
};

if (!Array.isArray(parsed.posts) || parsed.posts.length < 1 || parsed.posts.length > 4) {
  throw new Error("POSTS.json must list between 1 and 4 posts");
}

const seen = new Set<string>();
for (const post of parsed.posts) {
  if (typeof post !== "string" || !/^https:\/\/x\.com\/[^/]+\/status\/\d+$/.test(post)) {
    throw new Error(`Invalid X post address: ${String(post)}`);
  }
  if (seen.has(post)) {
    throw new Error(`Duplicate X post address: ${post}`);
  }
  seen.add(post);
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(sourcePath, join(outputDir, "POSTS.json"));
