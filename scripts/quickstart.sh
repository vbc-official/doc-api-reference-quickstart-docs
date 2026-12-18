#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="402"
SKILL_SLUG="doc-api-reference-quickstart-docs"
REPO_URL="https://github.com/vbc-official/doc-api-reference-quickstart-docs.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "API Specification" "OpenAPI 3.x spec, GraphQL SDL, protobuf definitions, or route handler source files."
  printf '  - %s: %s\n' "Authentication Model" "Token format (Bearer JWT, API key header, OAuth2 flow), scopes, and sandbox base URL."
  printf '  - %s: %s\n' "Core Use Cases" "Top 3-5 integration workflows developers perform first (e.g., create resource, poll status, handle webhook)."
  printf '  - %s: %s\n' "Rate Limits & Pagination" "Quota headers, backoff expectations, and cursor or offset pagination contract."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] 5-Minute Quickstart guide with working `curl` and language-specific examples."
  printf '%s\n' "2. [ ] Standardized endpoint reference pages with parameter tables, schemas, and full request/response pairs."
  printf '%s\n' "3. [ ] Dedicated guides for Authentication, Pagination, Rate Limits, and Error Codes."
  printf '%s\n' "4. [ ] Schema and example parity check passed against source spec."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
