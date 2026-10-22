#!/usr/bin/env node

/**
 * CLI runner for offline blog import validation.
 * Safe & pure local execution: Zero database connections, queries, or writes.
 *
 * Usage:
 *   npx tsx scripts/validate-blog-import.ts
 *   npx tsx scripts/validate-blog-import.ts --json
 *   npx tsx scripts/validate-blog-import.ts --strict
 */

import {
  validateStaticBlogArticles,
  formatValidationReport,
} from "../lib/blog/import-validator";

function main() {
  const args = process.argv.slice(2);
  const jsonMode = args.includes("--json");
  const strictMode = args.includes("--strict");

  const report = validateStaticBlogArticles();

  if (jsonMode) {
    console.log(JSON.stringify(report, null, 2));
  } else {
    console.log(formatValidationReport(report));
  }

  // In strict mode, exit with code 1 if any blockers exist
  if (strictMode) {
    const hasBlockers =
      report.summary.contentReviewBlockers > 0 ||
      report.summary.authorResolutionBlockers > 0 ||
      report.summary.technicalFailures > 0;

    if (hasBlockers) {
      process.exit(1);
    }
  }

  process.exit(0);
}

main();
