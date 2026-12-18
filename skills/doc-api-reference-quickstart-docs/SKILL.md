---
name: doc-api-reference-quickstart-docs
description: >-
  Use when: Documenting a new REST, GraphQL, or gRPC API or SDK for internal or external developers. Designs developer-friendly API reference documentation and 5-minute quickstarts covering authentication, endpoints, schemas, error codes, and multi-language request examples. Produces: 5-Minute Quickstart guide with working `curl` and language-specific examples. | Kích hoạt khi cần: Cấu trúc tài liệu API Reference, ví dụ và Quickstart 5 phút - Thiết kế tài liệu tham chiếu API thân thiện với lập trình viên cùng quickstart 5 phút, bao gồm xác thực, endpoint, schema, mã lỗi và ví dụ đa ngôn ngữ..
---

# Structuring API Reference Docs, Examples, and 5-Minute Quickstarts (Cấu trúc tài liệu API Reference, ví dụ và Quickstart 5 phút)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Technical & Business Writing | **Repository:** `vbc-official/doc-api-reference-quickstart-docs`
> **VI Summary:** Thiết kế tài liệu tham chiếu API thân thiện với lập trình viên cùng quickstart 5 phút, bao gồm xác thực, endpoint, schema, mã lỗi và ví dụ đa ngôn ngữ.

## 1. When to Use / Khi nào kích hoạt
- Documenting a new REST, GraphQL, or gRPC API or SDK for internal or external developers.
- Turning raw OpenAPI/Swagger specs into narrative quickstarts and task-oriented integration guides.
- Auditing existing API docs that generate repetitive support tickets around auth, pagination, or error handling.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Separate tutorials from reference: give developers a 5-minute Quickstart to get a 200 OK first, then a complete Reference for every parameter.
- Complete request-response pairs: every endpoint needs a realistic request payload, headers, and full JSON response body.
- Explicit error contracts: document every HTTP status code, machine-readable error code, and concrete remediation step.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **API Specification** | OpenAPI 3.x spec, GraphQL SDL, protobuf definitions, or route handler source files. |
| **Authentication Model** | Token format (Bearer JWT, API key header, OAuth2 flow), scopes, and sandbox base URL. |
| **Core Use Cases** | Top 3-5 integration workflows developers perform first (e.g., create resource, poll status, handle webhook). |
| **Rate Limits & Pagination** | Quota headers, backoff expectations, and cursor or offset pagination contract. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Three-Column Completeness: Every endpoint doc must specify (1) Inputs & Constraints, (2) Runnable Request Example, (3) Full Response & Error Schemas.
- Consistency Rule: Use identical field naming, timestamp format (ISO 8601 UTC), and ID prefixes across all examples.
- Zero Ambiguous Types: Always specify whether numbers are integers or floats, and whether timestamps are Unix seconds, milliseconds, or ISO 8601 strings.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Leaving out authentication headers or required `Content-Type` headers in `curl` snippets.
- [!] Returning truncated `{ ... }` JSON responses that hide nested object structures developers need to parse.
- [!] Documenting happy-path 200 responses only while omitting validation error shapes and rate-limit recovery.

### Verification Checklist
- [ ] 5-Minute Quickstart guide with working `curl` and language-specific examples.
- [ ] Standardized endpoint reference pages with parameter tables, schemas, and full request/response pairs.
- [ ] Dedicated guides for Authentication, Pagination, Rate Limits, and Error Codes.
- [ ] Schema and example parity check passed against source spec.
