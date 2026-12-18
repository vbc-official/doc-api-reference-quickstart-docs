#!/usr/bin/env python3
"""Python runner and input validator for doc-api-reference-quickstart-docs."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
