// SPDX-License-Identifier: MIT
// main.ts — entry program for "Nine seconds before the deadline".
//
// The whole job of this program is deliberately tiny: it takes the
// repository's POST.json file, which names the X post that carries the
// entry's video, and copies it byte for byte into the output directory
// the grader provides. Nothing else is written, nothing is deleted, and
// no network access is needed. Running it twice writes the same bytes
// both times, because the copy is verbatim and the destination file is
// simply overwritten in place.

import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

// Where the repository lives. The harness may point at it with
// MAKEFUN_BOT_DIR; otherwise the directory holding this very file is
// the repository root (the grader runs this file as /bot/main.ts).
function repositoryRoot(): string {
  const fromEnv = process.env.MAKEFUN_BOT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return resolve(fromEnv);
  }
  return dirname(fileURLToPath(import.meta.url));
}

// Where the output goes. The harness may point at it with
// MAKEFUN_OUTPUT_DIR; otherwise the grader's /output is used.
function outputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv !== undefined && fromEnv !== "") {
    return resolve(fromEnv);
  }
  return "/output";
}

function main(): void {
  const root = repositoryRoot();
  const out = outputDir();
  const source = join(root, "POST.json");

  // Read the file once so a malformed POST.json fails loudly here,
  // before anything is written to the output directory.
  const raw = readFileSync(source, "utf8");
  const parsed: unknown = JSON.parse(raw);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) {
    throw new Error("POST.json must hold one JSON object");
  }
  const url = (parsed as { url?: unknown }).url;
  if (typeof url !== "string" || url === "") {
    throw new Error("POST.json must name the post in a non-empty url string");
  }
  // The address must look like an X post address: a host of x.com or
  // twitter.com, a handle, /status/, and digits only for the id. A
  // typo here would hand in a post that does not exist, so fail loudly
  // instead of copying a bad address into the output.
  const postShape =
    /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/[^/]+\/status\/\d+\/?$/;
  if (!postShape.test(url)) {
    throw new Error(`POST.json url is not an X post address: ${url}`);
  }

  // Create the output directory if it is missing. The directory itself
  // is never removed: on the grader it is writable but unremovable, and
  // removing it would end the run with an error.
  mkdirSync(out, { recursive: true });

  // Copy the file verbatim so the bytes the grader reads are exactly
  // the bytes this repository holds.
  copyFileSync(source, join(out, "POST.json"));
  console.log(`POST.json copied to ${join(out, "POST.json")} for ${url}`);
}

main();
