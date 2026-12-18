import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "402",
  "slug": "doc-api-reference-quickstart-docs",
  "title": "Structuring API Reference Docs, Examples, and 5-Minute Quickstarts",
  "description": "Designs developer-friendly API reference documentation and 5-minute quickstarts covering authentication, endpoints, schemas, error codes, and multi-language request examples.",
  "category": "Technical & Business Writing",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "API Specification",
      "detail": "OpenAPI 3.x spec, GraphQL SDL, protobuf definitions, or route handler source files."
    },
    {
      "field": "Authentication Model",
      "detail": "Token format (Bearer JWT, API key header, OAuth2 flow), scopes, and sandbox base URL."
    },
    {
      "field": "Core Use Cases",
      "detail": "Top 3-5 integration workflows developers perform first (e.g., create resource, poll status, handle webhook)."
    },
    {
      "field": "Rate Limits & Pagination",
      "detail": "Quota headers, backoff expectations, and cursor or offset pagination contract."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Define Base URLs, Versioning, and Auth Setup",
      "actions": [
        "Document production and sandbox base URLs, API version header or path prefix, and TLS requirements.",
        "Write a step-by-step authentication section showing the exact header format (`Authorization: Bearer ...`) and how to test credentials with a single `curl` call."
      ]
    },
    {
      "stepTitle": "Write the 5-Minute Quickstart Guide",
      "actions": [
        "Select the single highest-value endpoint and walk through obtaining a key, making one write or read call, and inspecting the response.",
        "Provide runnable examples in `curl` plus at least two primary SDK languages (e.g., JavaScript/TypeScript and Python)."
      ]
    },
    {
      "stepTitle": "Structure Endpoint Reference Entries Uniformly",
      "actions": [
        "For each endpoint, list HTTP method, path, summary, required scopes, path/query parameters, and request body schema with types, constraints, and defaults.",
        "Include realistic 200/201 success response payloads alongside 400, 401, 403, 404, and 429 error examples."
      ]
    },
    {
      "stepTitle": "Document Cross-Cutting Contracts",
      "actions": [
        "Add dedicated sections for pagination (cursor fields, `limit`, `has_more`), idempotency keys, and rate-limit headers (`X-RateLimit-Remaining`, `Retry-After`).",
        "If webhooks exist, document payload signing verification, retry schedule, and expected 2xx acknowledgement timeout."
      ]
    },
    {
      "stepTitle": "Validate Examples Against the Live Contract",
      "actions": [
        "Cross-check every field name, enum value, and data type in examples against the OpenAPI schema or backend serializer.",
        "Verify that no real customer IDs, secrets, or production tokens appear in any sample payload."
      ]
    }
  ],
  "rules": [
    "Three-Column Completeness: Every endpoint doc must specify (1) Inputs & Constraints, (2) Runnable Request Example, (3) Full Response & Error Schemas.",
    "Consistency Rule: Use identical field naming, timestamp format (ISO 8601 UTC), and ID prefixes across all examples.",
    "Zero Ambiguous Types: Always specify whether numbers are integers or floats, and whether timestamps are Unix seconds, milliseconds, or ISO 8601 strings."
  ],
  "pitfalls": [
    "Leaving out authentication headers or required `Content-Type` headers in `curl` snippets.",
    "Returning truncated `{ ... }` JSON responses that hide nested object structures developers need to parse.",
    "Documenting happy-path 200 responses only while omitting validation error shapes and rate-limit recovery."
  ],
  "checklist": [
    "5-Minute Quickstart guide with working `curl` and language-specific examples.",
    "Standardized endpoint reference pages with parameter tables, schemas, and full request/response pairs.",
    "Dedicated guides for Authentication, Pagination, Rate Limits, and Error Codes.",
    "Schema and example parity check passed against source spec."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
