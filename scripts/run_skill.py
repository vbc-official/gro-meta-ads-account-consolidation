#!/usr/bin/env python3
"""Python runner and input validator for gro-meta-ads-account-consolidation."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
  "id": "327",
  "slug": "gro-meta-ads-account-consolidation",
  "title": "Simplified Meta Ads Account Structure for Maximum Algorithm Signal",
  "description": "Consolidates fragmented Meta Ads campaigns and ad sets into high-signal structures that exit the learning phase faster and lower CPA.",
  "category": "Growth, Paid Ads & CRO",
  "language": "en",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Current Account Export",
      "detail": "Last 30 days of campaign, ad set, and ad-level spend, conversions, CPA, and learning status."
    },
    {
      "field": "Monthly Ad Budget & Target CPA",
      "detail": "Total Meta budget and allowable CPA or minimum ROAS threshold."
    },
    {
      "field": "Conversion Event & Attribution Window",
      "detail": "Primary optimization event (Purchase, Qualified Lead) and click/view window (e.g., 7d click / 1d view)."
    },
    {
      "field": "Product Catalog & Margin Tiers",
      "detail": "SKU groups or service lines that require distinct landing pages or ROAS targets."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Audit Fragmentation and Auction Overlap",
      "actions": [
        "Identify ad sets generating fewer than 50 optimization events per 7-day rolling window.",
        "Flag overlapping lookalike, interest, and retargeting ad sets competing in the same geo."
      ]
    },
    {
      "stepTitle": "Calculate Consolidation Capacity",
      "actions": [
        "Divide weekly account budget by target CPA to determine maximum sustainable ad sets (Weekly Conversions / 50).",
        "Group SKUs or offers with similar unit economics into unified CBO or Advantage+ Shopping campaigns."
      ]
    },
    {
      "stepTitle": "Design the Target Account Architecture",
      "actions": [
        "Establish 1 primary Scaling Campaign (CBO or ASC) with broad geo/age/gender targeting.",
        "Establish 1 dedicated Creative Testing Campaign (ABO or CBO with min/max spend caps) using 3-2-2 or structured batch tests."
      ]
    },
    {
      "stepTitle": "Configure Exclusions and Brand Safety",
      "actions": [
        "Apply existing customer exclusions (180-day purchasers or active subscribers) where net-new acquisition is required.",
        "Verify pixel/CAPI event match quality and domain verification before launching."
      ]
    },
    {
      "stepTitle": "Execute Phased Migration",
      "actions": [
        "Launch consolidated campaigns alongside legacy winners for 5-7 days to avoid sudden volume cliffs.",
        "Pause underperforming fragmented ad sets once consolidated campaigns exit learning and hit target CPA."
      ]
    }
  ],
  "rules": [
    "Learning Exit Threshold: >= 50 optimization events per ad set per 7 days.",
    "Max Active Ad Sets = Floor((Weekly Budget / Target CPA) / 50).",
    "Limit active ads per ad set to 3-6 distinct concepts so spend does not starve challengers."
  ],
  "pitfalls": [
    "Turning off all legacy campaigns on Day 1 before the new consolidated structure gathers signal.",
    "Running separate ad sets for minor demographic splits that Meta optimizes automatically.",
    "Testing 15+ ads inside a single ad set where 1 legacy ad consumes 95% of impressions."
  ],
  "checklist": [
    "Fragmentation audit showing learning-limited spend percentage and overlap findings.",
    "Target account blueprint specifying campaign types, budgets, and naming conventions.",
    "Audience exclusion list and CAPI/pixel verification sign-off.",
    "7-day phased cutover schedule with rollback criteria."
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
