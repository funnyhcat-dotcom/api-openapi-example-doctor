#!/usr/bin/env node
import { readFileSync } from 'node:fs';
import { auditOpenApiExampleDocs, formatReport, parseArgs } from '../src/index.js';
const help=`api-openapi-example-doctor

Audit OpenAPI docs for practical examples: requests, responses, errors, auth, pagination, idempotency, webhooks, realistic values, and validation hints.

Usage:\n  api-openapi-example-doctor <openapi.yaml|json|md> [--min-score 80] [--json] [--expect-fail]\n`;
try{const args=parseArgs(process.argv.slice(2));if(args.help){console.log(help);process.exit(0)}if(!args.file)throw new Error('Missing file. Run with --help for usage.');const report=auditOpenApiExampleDocs(readFileSync(args.file,'utf8'),{minScore:args.minScore});if(args.json)console.log(JSON.stringify(report,null,2));else console.log(formatReport(report));process.exit((args.expectFail?!report.passed:report.passed)?0:1)}catch(e){console.error(`api-openapi-example-doctor: ${e.message}`);process.exit(2)}
