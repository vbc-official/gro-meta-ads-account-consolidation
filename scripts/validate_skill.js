#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");

const SKILL_SPEC = {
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
};

function buildTemplate() {
  const tpl = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    tpl[item.field] = "";
  }
  return tpl;
}

function validateInput(payload) {
  const present = [];
  const missing = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const val = payload[item.field];
    if (val === undefined || val === null || String(val).trim() === "") missing.push(item.field);
    else present.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const score = total > 0 ? Math.round((present.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, readinessPercent: score, presentFields: present, missingFields: missing };
}

function main() {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const target = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(target, JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
    console.log("Created template:", target);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const result = validateInput(JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")));
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  if (args.includes("--checklist")) {
    SKILL_SPEC.checklist.forEach((item, i) => console.log(`${i + 1}. [ ] ${item}`));
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    requiredFields: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (require.main === module) {
  main();
}

module.exports = { SKILL_SPEC, buildTemplate, validateInput };
