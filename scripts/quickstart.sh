#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="327"
SKILL_SLUG="gro-meta-ads-account-consolidation"
REPO_URL="https://github.com/vbc-official/gro-meta-ads-account-consolidation.git"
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
  printf '  - %s: %s\n' "Current Account Export" "Last 30 days of campaign, ad set, and ad-level spend, conversions, CPA, and learning status."
  printf '  - %s: %s\n' "Monthly Ad Budget & Target CPA" "Total Meta budget and allowable CPA or minimum ROAS threshold."
  printf '  - %s: %s\n' "Conversion Event & Attribution Window" "Primary optimization event (Purchase, Qualified Lead) and click/view window (e.g., 7d click / 1d view)."
  printf '  - %s: %s\n' "Product Catalog & Margin Tiers" "SKU groups or service lines that require distinct landing pages or ROAS targets."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Fragmentation audit showing learning-limited spend percentage and overlap findings."
  printf '%s\n' "2. [ ] Target account blueprint specifying campaign types, budgets, and naming conventions."
  printf '%s\n' "3. [ ] Audience exclusion list and CAPI/pixel verification sign-off."
  printf '%s\n' "4. [ ] 7-day phased cutover schedule with rollback criteria."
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
