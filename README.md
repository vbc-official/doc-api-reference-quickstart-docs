# Structuring API Reference Docs, Examples, and 5-Minute Quickstarts (Cấu trúc tài liệu API Reference, ví dụ và Quickstart 5 phút)

> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-api-reference-quickstart-docs` | **License:** MIT

- **EN:** Designs developer-friendly API reference documentation and 5-minute quickstarts covering authentication, endpoints, schemas, error codes, and multi-language request examples.
- **VI:** **Cấu trúc tài liệu API Reference, ví dụ và Quickstart 5 phút** - Thiết kế tài liệu tham chiếu API thân thiện với lập trình viên cùng quickstart 5 phút, bao gồm xác thực, endpoint, schema, mã lỗi và ví dụ đa ngôn ngữ.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Structuring API Reference Docs, Examples, and 5-Minute Quickstarts** (**Cấu trúc tài liệu API Reference, ví dụ và Quickstart 5 phút**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- Documenting a new REST, GraphQL, or gRPC API or SDK for internal or external developers.
- Turning raw OpenAPI/Swagger specs into narrative quickstarts and task-oriented integration guides.
- Auditing existing API docs that generate repetitive support tickets around auth, pagination, or error handling.

**Sample Prompts (EN / VI):**
- *"Use `doc-api-reference-quickstart-docs` to execute Structuring API Reference Docs, Examples, and 5-Minute Quickstarts for my current project."*
- *"Áp dụng skill `doc-api-reference-quickstart-docs` (Cấu trúc tài liệu API Reference, ví dụ và Quickstart 5 phút) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Structuring API Reference Docs, Examples, and 5-Minute Quickstarts."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Separate tutorials from reference: give developers a 5-minute Quickstart to get a 200 OK first, then a complete Reference for every parameter.
- Complete request-response pairs: every endpoint needs a realistic request payload, headers, and full JSON response body.
- Explicit error contracts: document every HTTP status code, machine-readable error code, and concrete remediation step.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **API Specification** | OpenAPI 3.x spec, GraphQL SDL, protobuf definitions, or route handler source files. |
| **Authentication Model** | Token format (Bearer JWT, API key header, OAuth2 flow), scopes, and sandbox base URL. |
| **Core Use Cases** | Top 3-5 integration workflows developers perform first (e.g., create resource, poll status, handle webhook). |
| **Rate Limits & Pagination** | Quota headers, backoff expectations, and cursor or offset pagination contract. |

**Sample JSON Payload (`input.json`):**
```json
{
  "API Specification": "<OpenAPI 3.x spec, GraphQL SDL, protobuf definiti>",
  "Authentication Model": "<Token format (Bearer JWT, API key header, OAuth2>",
  "Core Use Cases": "<Top 3-5 integration workflows developers perform>",
  "Rate Limits & Pagination": "<Quota headers, backoff expectations, and cursor >"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Define Base URLs, Versioning, and Auth Setup
  - Document production and sandbox base URLs, API version header or path prefix, and TLS requirements.
  - Write a step-by-step authentication section showing the exact header format (`Authorization: Bearer ...`) and how to test credentials with a single `curl` call.

### Step 2: Write the 5-Minute Quickstart Guide
  - Select the single highest-value endpoint and walk through obtaining a key, making one write or read call, and inspecting the response.
  - Provide runnable examples in `curl` plus at least two primary SDK languages (e.g., JavaScript/TypeScript and Python).

### Step 3: Structure Endpoint Reference Entries Uniformly
  - For each endpoint, list HTTP method, path, summary, required scopes, path/query parameters, and request body schema with types, constraints, and defaults.
  - Include realistic 200/201 success response payloads alongside 400, 401, 403, 404, and 429 error examples.

### Step 4: Document Cross-Cutting Contracts
  - Add dedicated sections for pagination (cursor fields, `limit`, `has_more`), idempotency keys, and rate-limit headers (`X-RateLimit-Remaining`, `Retry-After`).
  - If webhooks exist, document payload signing verification, retry schedule, and expected 2xx acknowledgement timeout.

### Step 5: Validate Examples Against the Live Contract
  - Cross-check every field name, enum value, and data type in examples against the OpenAPI schema or backend serializer.
  - Verify that no real customer IDs, secrets, or production tokens appear in any sample payload.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Three-Column Completeness: Every endpoint doc must specify (1) Inputs & Constraints, (2) Runnable Request Example, (3) Full Response & Error Schemas.
- Consistency Rule: Use identical field naming, timestamp format (ISO 8601 UTC), and ID prefixes across all examples.
- Zero Ambiguous Types: Always specify whether numbers are integers or floats, and whether timestamps are Unix seconds, milliseconds, or ISO 8601 strings.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Leaving out authentication headers or required `Content-Type` headers in `curl` snippets.
- [!] Returning truncated `{ ... }` JSON responses that hide nested object structures developers need to parse.
- [!] Documenting happy-path 200 responses only while omitting validation error shapes and rate-limit recovery.

### Verification Checklist
- [ ] 5-Minute Quickstart guide with working `curl` and language-specific examples.
- [ ] Standardized endpoint reference pages with parameter tables, schemas, and full request/response pairs.
- [ ] Dedicated guides for Authentication, Pagination, Rate Limits, and Error Codes.
- [ ] Schema and example parity check passed against source spec.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/doc-api-reference-quickstart-docs.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\doc-api-reference-quickstart-docs` (Windows) or `~/.gemini/config/plugins/doc-api-reference-quickstart-docs` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/doc-api-reference-quickstart-docs/` into `.agents/skills/doc-api-reference-quickstart-docs` or `.claude/skills/doc-api-reference-quickstart-docs`.

### Repository Layout / Cấu trúc tệp
```text
doc-api-reference-quickstart-docs/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/doc-api-reference-quickstart-docs/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
