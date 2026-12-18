# Simplified Meta Ads Account Structure for Maximum Algorithm Signal (Tối giản cấu trúc tài khoản Meta Ads để tối ưu tín hiệu thuật toán)

> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-meta-ads-account-consolidation` | **License:** MIT

- **EN:** Consolidates fragmented Meta Ads campaigns and ad sets into high-signal structures that exit the learning phase faster and lower CPA.
- **VI:** **Tối giản cấu trúc tài khoản Meta Ads để tối ưu tín hiệu thuật toán** - Hợp nhất các chiến dịch và nhóm quảng cáo Meta Ads phân mảnh thành cấu trúc giàu tín hiệu giúp thoát giai đoạn máy học nhanh hơn và giảm chi phí CPA.

---

## 1. Overview & Core Capabilities / Tổng quan & Chức năng

This bilingual SEO skill equips AI agents and practitioners with a complete, repeatable execution workflow for **Simplified Meta Ads Account Structure for Maximum Algorithm Signal** (**Tối giản cấu trúc tài khoản Meta Ads để tối ưu tín hiệu thuật toán**):
1. **Input Schema Enforcement / Kiểm tra đầu vào:** Validates 4 required input fields before execution begins.
2. **Structured 5-Step Workflow / Quy trình 5 bước chuẩn:** Guides execution from discovery and standards checks through final deliverable generation.
3. **Guardrails & Quality Gate / Kiểm soát chất lượng:** Enforces domain rules, highlights common failure modes, and provides a 4-item verification checklist.

## 2. When to Use & Sample Prompts / Khi nào sử dụng & Câu lệnh mẫu

- An ad account suffers from 'Learning Limited' status across more than 30% of active ad sets.
- Multiple campaigns target overlapping audiences, causing internal auction overlap and rising CPMs.
- Media buyers want to transition legacy micro-segmented accounts to Advantage+ and broad targeting.

**Sample Prompts (EN / VI):**
- *"Use `gro-meta-ads-account-consolidation` to execute Simplified Meta Ads Account Structure for Maximum Algorithm Signal for my current project."*
- *"Áp dụng skill `gro-meta-ads-account-consolidation` (Tối giản cấu trúc tài khoản Meta Ads để tối ưu tín hiệu thuật toán) cho dự án hiện tại và xuất checklist nghiệm thu."*
- *"Generate the required input template and verification checklist for Simplified Meta Ads Account Structure for Maximum Algorithm Signal."*

## 3. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn

- Feed Meta's delivery algorithm consolidated conversion volume rather than splitting budgets thin.
- Use creative diversity to do the targeting instead of rigid interest stacks.
- Separate prospecting, retargeting (only when justified), and creative testing cleanly.

## 4. Required Inputs / Dữ liệu đầu vào

| Input Field | Requirement & Format |
| :--- | :--- |
| **Current Account Export** | Last 30 days of campaign, ad set, and ad-level spend, conversions, CPA, and learning status. |
| **Monthly Ad Budget & Target CPA** | Total Meta budget and allowable CPA or minimum ROAS threshold. |
| **Conversion Event & Attribution Window** | Primary optimization event (Purchase, Qualified Lead) and click/view window (e.g., 7d click / 1d view). |
| **Product Catalog & Margin Tiers** | SKU groups or service lines that require distinct landing pages or ROAS targets. |

**Sample JSON Payload (`input.json`):**
```json
{
  "Current Account Export": "<Last 30 days of campaign, ad set, and ad-level s>",
  "Monthly Ad Budget & Target CPA": "<Total Meta budget and allowable CPA or minimum R>",
  "Conversion Event & Attribution Window": "<Primary optimization event (Purchase, Qualified >",
  "Product Catalog & Margin Tiers": "<SKU groups or service lines that require distinc>"
}
```

## 5. Step-by-Step Workflow / Quy trình thực hiện từng bước

### Step 1: Audit Fragmentation and Auction Overlap
  - Identify ad sets generating fewer than 50 optimization events per 7-day rolling window.
  - Flag overlapping lookalike, interest, and retargeting ad sets competing in the same geo.

### Step 2: Calculate Consolidation Capacity
  - Divide weekly account budget by target CPA to determine maximum sustainable ad sets (Weekly Conversions / 50).
  - Group SKUs or offers with similar unit economics into unified CBO or Advantage+ Shopping campaigns.

### Step 3: Design the Target Account Architecture
  - Establish 1 primary Scaling Campaign (CBO or ASC) with broad geo/age/gender targeting.
  - Establish 1 dedicated Creative Testing Campaign (ABO or CBO with min/max spend caps) using 3-2-2 or structured batch tests.

### Step 4: Configure Exclusions and Brand Safety
  - Apply existing customer exclusions (180-day purchasers or active subscribers) where net-new acquisition is required.
  - Verify pixel/CAPI event match quality and domain verification before launching.

### Step 5: Execute Phased Migration
  - Launch consolidated campaigns alongside legacy winners for 5-7 days to avoid sudden volume cliffs.
  - Pause underperforming fragmented ad sets once consolidated campaigns exit learning and hit target CPA.

## 6. Rules, Formulas & Guardrails / Quy tắc & Định mức kiểm soát

- Learning Exit Threshold: >= 50 optimization events per ad set per 7 days.
- Max Active Ad Sets = Floor((Weekly Budget / Target CPA) / 50).
- Limit active ads per ad set to 3-6 distinct concepts so spend does not starve challengers.

## 7. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu

### Common Pitfalls to Avoid
- [!] Turning off all legacy campaigns on Day 1 before the new consolidated structure gathers signal.
- [!] Running separate ad sets for minor demographic splits that Meta optimizes automatically.
- [!] Testing 15+ ads inside a single ad set where 1 legacy ad consumes 95% of impressions.

### Verification Checklist
- [ ] Fragmentation audit showing learning-limited spend percentage and overlap findings.
- [ ] Target account blueprint specifying campaign types, budgets, and naming conventions.
- [ ] Audience exclusion list and CAPI/pixel verification sign-off.
- [ ] 7-day phased cutover schedule with rollback criteria.

## 8. Installation & Repository Layout / Hướng dẫn Cài đặt & Cấu trúc Kho

### Quick Install / Cài đặt nhanh
```bash
git clone https://github.com/vbc-official/gro-meta-ads-account-consolidation.git
```

- **Antigravity Plugin:** Copy this repository into `%USERPROFILE%\.gemini\config\plugins\gro-meta-ads-account-consolidation` (Windows) or `~/.gemini/config/plugins/gro-meta-ads-account-consolidation` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** Copy `skills/gro-meta-ads-account-consolidation/` into `.agents/skills/gro-meta-ads-account-consolidation` or `.claude/skills/gro-meta-ads-account-consolidation`.

### Repository Layout / Cấu trúc tệp
```text
gro-meta-ads-account-consolidation/
├── SKILL.md                              # Bilingual EN/VI agent instruction specification
├── skills/gro-meta-ads-account-consolidation/SKILL.md         # Plugin-compatible skill path
├── plugin.json                           # Antigravity plugin manifest
├── README.md                             # Bilingual EN/VI user & SEO guide
└── assets/icon.svg
```

## License / Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
