#!/usr/bin/env node

/**
 * Production-conscious runner for importing editorial drafts into the CMS.
 *
 * SAFETY INVARIANTS:
 * 1. Default execution is strictly DRY_RUN mode.
 * 2. Writes REQUIRE the explicit CLI flag `--execute-write`, a verified `--author-id=<id>`,
 *    and an explicit `--payload=<path>`.
 * 3. Without `--execute-write`, zero database insert, update, or mutation operations will occur.
 * 4. Checks all 9 target slugs for collisions; if any collision exists, aborts entire batch immediately.
 * 5. All created posts remain DRAFT with null publishedAt.
 *
 * Usage:
 *   # Dry run (default):
 *   npx tsx scripts/import-editorial-drafts.ts --author-id=usr_12345 --payload=/path/to/payload.json
 *
 *   # Explicitly authorized write:
 *   npx tsx scripts/import-editorial-drafts.ts --author-id=usr_12345 --payload=/path/to/payload.json --execute-write
 */

import { prisma } from "../lib/prisma";
import {
  runEditorialImport,
  parseMaskedDatabaseTarget,
  type ImportOptions,
} from "../lib/blog/import-drafts-runner";

export interface ParsedCliArgs {
  authorId?: string;
  payloadPath?: string;
  executeWrite: boolean;
  dryRun: boolean;
  help: boolean;
  errors: string[];
}

export function parseCliArguments(argv: string[]): ParsedCliArgs {
  const result: ParsedCliArgs = {
    executeWrite: false,
    dryRun: true,
    help: false,
    errors: [],
  };

  for (const arg of argv) {
    if (arg === "--help" || arg === "-h") {
      result.help = true;
    } else if (arg.startsWith("--author-id=")) {
      const val = arg.slice("--author-id=".length).trim();
      if (val.length > 0) {
        result.authorId = val;
      } else {
        result.errors.push("Missing value for argument: --author-id=<id>");
      }
    } else if (arg === "--author-id" || (arg.startsWith("--author-id") && !arg.startsWith("--author-id="))) {
      result.errors.push("Malformed --author-id argument. Expected format: --author-id=<id>");
    } else if (arg.startsWith("--payload=")) {
      const val = arg.slice("--payload=".length).trim();
      if (val.length > 0) {
        result.payloadPath = val;
      } else {
        result.errors.push("Missing value for argument: --payload=<path>");
      }
    } else if (arg === "--payload" || (arg.startsWith("--payload") && !arg.startsWith("--payload="))) {
      result.errors.push("Malformed --payload argument. Expected format: --payload=<path>");
    } else if (arg === "--execute-write") {
      result.executeWrite = true;
      result.dryRun = false;
    } else if (arg === "--dry-run") {
      result.dryRun = true;
      result.executeWrite = false;
    } else if (arg.startsWith("--execute-write=")) {
      result.errors.push(
        `Malformed flag '${arg}'. '--execute-write' is a standalone boolean flag and does not accept values.`
      );
    } else {
      result.errors.push(`Unrecognized argument: '${arg}'`);
    }
  }

  if (!result.help) {
    if (!result.authorId && !result.errors.some((e) => e.includes("--author-id"))) {
      result.errors.push("Missing required argument: --author-id=<id>");
    }
    if (!result.payloadPath && !result.errors.some((e) => e.includes("--payload"))) {
      result.errors.push("Missing required argument: --payload=<path>");
    }
  }

  return result;
}

export function printUsage(): void {
  console.log(`
Aformix Editorial Drafts CMS Importer
-------------------------------------
Options:
  --author-id=<id>     Required. Confirmed User.id of an eligible author (isBlogWriter=true or role='ADMIN').
  --payload=<path>     Required. Path to external JSON payload file.
  --execute-write      Optional. Explicit authorization to execute transactional database writes.
                       Without this flag, the script runs in read-only DRY_RUN mode.
  --dry-run            Optional. Explicitly enforce dry-run mode (default).
  --help, -h           Show this help message.

Examples:
  # Safe Dry-Run (validates author, schema, and slug collisions without writes):
  npx tsx scripts/import-editorial-drafts.ts --author-id=usr_clh123 --payload=/path/to/payload.json

  # Authorized Database Write (creates 9 DRAFT posts + initial baseline revisions):
  npx tsx scripts/import-editorial-drafts.ts --author-id=usr_clh123 --payload=/path/to/payload.json --execute-write
`);
}

async function main(): Promise<void> {
  const parsed = parseCliArguments(process.argv.slice(2));

  if (parsed.help) {
    printUsage();
    process.exit(0);
  }

  if (parsed.errors.length > 0) {
    console.error("\n❌ CLI ARGUMENT VALIDATION FAILED:");
    parsed.errors.forEach((err) => console.error(`  - ${err}`));
    printUsage();
    process.exit(1);
  }

  // Database target confirmation prior to accessing database
  const targetInfo = parseMaskedDatabaseTarget(process.env.DATABASE_URL);
  if (!targetInfo.success) {
    console.error("\n❌ DATABASE TARGET CONFIRMATION FAILED:");
    console.error(`Warning: ${targetInfo.error}`);
    console.error("Aborting database preflight. The datasource URL could not be verified safely.");
    process.exit(1);
  }

  console.log("================================================================================");
  console.log(`AFORMIX BLOG CMS: EDITORIAL DRAFTS IMPORTER [MODE: ${parsed.executeWrite ? "WRITE" : "DRY-RUN"}]`);
  console.log("================================================================================");
  console.log(`Database Target : Host: ${targetInfo.maskedHost} | DB: ${targetInfo.databaseName}`);
  console.log(`Environment     : ${process.env.NODE_ENV || "development"}`);
  console.log(`Payload Source  : ${parsed.payloadPath}`);
  console.log(`Target Author ID: ${parsed.authorId}`);
  console.log(`Execution Flag  : ${parsed.executeWrite ? "EXPLICIT_WRITE_AUTHORIZED" : "DRY_RUN_ONLY (DEFAULT)"}`);
  console.log("--------------------------------------------------------------------------------");

  const options: ImportOptions = {
    payloadPath: parsed.payloadPath,
    authorId: parsed.authorId,
    dryRun: parsed.dryRun,
    executeWrite: parsed.executeWrite,
    maxWait: 20000,
    timeout: 120000,
  };

  try {
    const result = await runEditorialImport(prisma as any, options);

    if (!result.success) {
      console.error("\n❌ IMPORT VALIDATION FAILED OR ABORTED:");
      console.error(`Reason: ${result.abortedReason || "Unknown error"}`);

      if (result.validationIssues.length > 0) {
        console.error("\nValidation Issues:");
        result.validationIssues.forEach((issue) => {
          console.error(`  - [${issue.slug || "GLOBAL"}] ${issue.field}: ${issue.message}`);
        });
      }

      if (result.slugCollisions.length > 0) {
        console.error("\nSlug Collisions in Target Database:");
        result.slugCollisions.forEach((s) => {
          console.error(`  - Existing Post slug: /blog/${s}`);
        });
      }

      process.exit(1);
    }

    if (result.mode === "DRY_RUN") {
      console.log("\n✅ DRY-RUN VALIDATION SUCCEEDED:");
      console.log(`  - Total Articles Verified : ${result.totalArticles}`);
      console.log(`  - Author Verified         : ${result.author?.name || "N/A"} (${result.author?.email})`);
      console.log(`  - Author Eligibility      : isBlogWriter=${result.author?.isBlogWriter}, role=${result.author?.role}`);
      console.log(`  - Target Slugs Checked    : ${result.slugsChecked.length} (0 collisions)`);
      console.log(`  - Schema Preflight Check  : ${result.schemaPreflight?.status || "VERIFIED"}`);
      console.log("  - Schema Notice           : Note: Has not yet been run against a live production database in this task.");
      console.log("  - Post Lifecycles Verified: 100% DRAFT, publishedAt=null, views=0");
      console.log("  - Zero database records were created or modified (DRY_RUN mode).");
      console.log("\nTo execute actual transactional database writes, rerun with `--execute-write`.");
      process.exit(0);
    } else {
      console.log("\n🚀 TRANSACTIONAL WRITE SUCCEEDED:");
      console.log(`  - Total Posts Created     : ${result.importedPosts?.length || 0}`);
      console.log(`  - Baseline Revisions Built: ${result.importedPosts?.length || 0}`);
      console.log(`  - Author Assigned         : ${result.author?.email} (${result.author?.id})`);
      console.log("  - Status of All Posts     : DRAFT (Zero published or publicly visible)");
      console.log("\nImported Posts Summary:");
      result.importedPosts?.forEach((p, idx) => {
        console.log(`  [${idx + 1}/${result.importedPosts?.length}] ID: ${p.id} | Slug: /blog/${p.slug} | Status: ${p.status}`);
      });
      process.exit(0);
    }
  } catch (err: any) {
    console.error(`\nFATAL UNCAUGHT ERROR: ${err.message}`);
    process.exit(1);
  }
}

if (require.main === module) {
  main().catch((err) => {
    console.error("Unhandled fatal exception in main():", err);
    process.exit(1);
  });
}
