#!/usr/bin/env node

/**
 * Production-conscious runner for importing editorial drafts into the CMS.
 *
 * SAFETY INVARIANTS:
 * 1. Default execution is strictly DRY_RUN mode.
 * 2. Writes REQUIRE the explicit CLI flag `--execute-write` AND a verified `--author-id=<id>`.
 * 3. Without `--execute-write`, zero database insert, update, or mutation operations will occur.
 * 4. Checks all 9 target slugs for collisions; if any collision exists, aborts entire batch immediately.
 * 5. All created posts remain DRAFT with null publishedAt.
 *
 * Usage:
 *   # Dry run (default):
 *   npx tsx scripts/import-editorial-drafts.ts --author-id=usr_12345
 *
 *   # Explicitly authorized write:
 *   npx tsx scripts/import-editorial-drafts.ts --author-id=usr_12345 --execute-write
 *
 *   # Custom payload path:
 *   npx tsx scripts/import-editorial-drafts.ts --author-id=usr_12345 --payload=/path/to/payload.json
 */

import { prisma } from "../lib/prisma";
import {
  runEditorialImport,
  DEFAULT_PAYLOAD_PATH,
  type ImportOptions,
} from "../lib/blog/import-drafts-runner";

function printUsage(): void {
  console.log(`
Aformix Editorial Drafts CMS Importer
-------------------------------------
Options:
  --author-id=<id>     Required. Confirmed User.id of an eligible author (isBlogWriter=true or role='ADMIN').
  --execute-write      Optional. Explicit authorization to execute transactional database writes.
                       Without this flag, the script runs in read-only DRY_RUN mode.
  --dry-run            Optional. Explicitly enforce dry-run mode (default).
  --payload=<path>     Optional. Path to external JSON payload.
                       Default: ${DEFAULT_PAYLOAD_PATH}
  --help, -h           Show this help message.

Examples:
  # Safe Dry-Run (validates author, schema, and slug collisions without writes):
  npx tsx scripts/import-editorial-drafts.ts --author-id=usr_clh123

  # Authorized Database Write (creates 9 DRAFT posts + initial revisions):
  npx tsx scripts/import-editorial-drafts.ts --author-id=usr_clh123 --execute-write
`);
}

async function main(): Promise<void> {
  const args = process.argv.slice(2);

  if (args.includes("--help") || args.includes("-h")) {
    printUsage();
    process.exit(0);
  }

  // Parse arguments
  let authorId: string | undefined;
  let payloadPath: string = DEFAULT_PAYLOAD_PATH;
  let executeWrite = false;
  let dryRun = true;

  for (const arg of args) {
    if (arg.startsWith("--author-id=")) {
      authorId = arg.split("=")[1]?.trim();
    } else if (arg.startsWith("--payload=")) {
      payloadPath = arg.split("=")[1]?.trim();
    } else if (arg === "--execute-write") {
      executeWrite = true;
      dryRun = false;
    } else if (arg === "--dry-run") {
      dryRun = true;
      executeWrite = false;
    }
  }

  console.log("================================================================================");
  console.log(`AFORMIX BLOG CMS: EDITORIAL DRAFTS IMPORTER [MODE: ${executeWrite ? "WRITE" : "DRY-RUN"}]`);
  console.log("================================================================================");
  console.log(`Payload Source  : ${payloadPath}`);
  console.log(`Target Author ID: ${authorId || "NOT SUPPLIED (REQUIRED)"}`);
  console.log(`Execution Flag  : ${executeWrite ? "EXPLICIT_WRITE_AUTHORIZED" : "DRY_RUN_ONLY (DEFAULT)"}`);
  console.log("--------------------------------------------------------------------------------");

  if (!authorId) {
    console.error("FATAL: Missing required --author-id=<id> argument.");
    console.error("An existing author User.id must be provided to verify permissions and foreign keys.");
    printUsage();
    process.exit(1);
  }

  const options: ImportOptions = {
    payloadPath,
    authorId,
    dryRun,
    executeWrite,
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
