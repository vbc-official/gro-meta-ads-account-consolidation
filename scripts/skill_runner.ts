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
