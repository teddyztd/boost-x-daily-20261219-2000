// boost-x-daily-20261219-2000: publish POSTS.json manifest to /output.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const botDir = process.env.MAKEFUN_BOT_DIR ?? ".";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const parsed = JSON.parse(readFileSync(join(botDir, "POSTS.json"), "utf8")) as { posts?: unknown };
if (!Array.isArray(parsed.posts)) throw new Error("POSTS.json: posts array required");
const posts = parsed.posts as unknown[];
if (posts.length < 1 || posts.length > 4) throw new Error("POSTS.json: 1-4 posts");
const statusUrl = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[^/]+\/status\/\d+$/;
for (const p of posts) if (typeof p !== "string" || !statusUrl.test(p)) throw new Error(`bad URL: ${String(p)}`);
mkdirSync(outputDir, { recursive: true });
const unique = [...new Set(posts as string[])];
if (unique.length !== posts.length) throw new Error("POSTS.json: duplicate post URLs");
writeFileSync(join(outputDir, "POSTS.json"), JSON.stringify({ posts: unique }) + "\n");
console.log(`published ${posts.length} post(s)`);
