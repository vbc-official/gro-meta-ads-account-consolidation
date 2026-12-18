---
name: gro-meta-ads-account-consolidation
description: >-
  Use when: An ad account suffers from 'Learning Limited' status across more than 30% of active ad sets. Consolidates fragmented Meta Ads campaigns and ad sets into high-signal structures that exit the learning phase faster and lower CPA. Produces: Fragmentation audit showing learning-limited spend percentage and overlap findings. | Kích hoạt khi cần: Tối giản cấu trúc tài khoản Meta Ads để tối ưu tín hiệu thuật toán - Hợp nhất các chiến dịch và nhóm quảng cáo Meta Ads phân mảnh thành cấu trúc giàu tín hiệu giúp thoát giai đoạn máy học nhanh hơn và giảm chi phí CPA..
---

# Simplified Meta Ads Account Structure for Maximum Algorithm Signal (Tối giản cấu trúc tài khoản Meta Ads để tối ưu tín hiệu thuật toán)

> **Language Rule / Quy tắc ngôn ngữ:** Respond in the user's language (English or Vietnamese) or bilingually when requested.
> **Category / Danh mục:** Growth, Paid Ads & CRO | **Repository:** `vbc-official/gro-meta-ads-account-consolidation`
> **VI Summary:** Hợp nhất các chiến dịch và nhóm quảng cáo Meta Ads phân mảnh thành cấu trúc giàu tín hiệu giúp thoát giai đoạn máy học nhanh hơn và giảm chi phí CPA.

## 1. When to Use / Khi nào kích hoạt
- An ad account suffers from 'Learning Limited' status across more than 30% of active ad sets.
- Multiple campaigns target overlapping audiences, causing internal auction overlap and rising CPMs.
- Media buyers want to transition legacy micro-segmented accounts to Advantage+ and broad targeting.

## 2. Core Principles & Standards / Nguyên tắc & Tiêu chuẩn
- Feed Meta's delivery algorithm consolidated conversion volume rather than splitting budgets thin.
- Use creative diversity to do the targeting instead of rigid interest stacks.
- Separate prospecting, retargeting (only when justified), and creative testing cleanly.

## 3. Required Inputs / Dữ liệu đầu vào
| Input Field | Requirement & Format |
| :--- | :--- |
| **Current Account Export** | Last 30 days of campaign, ad set, and ad-level spend, conversions, CPA, and learning status. |
| **Monthly Ad Budget & Target CPA** | Total Meta budget and allowable CPA or minimum ROAS threshold. |
| **Conversion Event & Attribution Window** | Primary optimization event (Purchase, Qualified Lead) and click/view window (e.g., 7d click / 1d view). |
| **Product Catalog & Margin Tiers** | SKU groups or service lines that require distinct landing pages or ROAS targets. |

## 4. Step-by-Step Workflow / Quy trình thực hiện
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

## 5. Rules, Formulas & Guardrails / Quy tắc kiểm soát
- Learning Exit Threshold: >= 50 optimization events per ad set per 7 days.
- Max Active Ad Sets = Floor((Weekly Budget / Target CPA) / 50).
- Limit active ads per ad set to 3-6 distinct concepts so spend does not starve challengers.

## 6. Common Pitfalls & Verification Checklist / Lỗi thường gặp & Checklist nghiệm thu
### Common Pitfalls to Avoid
- [!] Turning off all legacy campaigns on Day 1 before the new consolidated structure gathers signal.
- [!] Running separate ad sets for minor demographic splits that Meta optimizes automatically.
- [!] Testing 15+ ads inside a single ad set where 1 legacy ad consumes 95% of impressions.

### Verification Checklist
- [ ] Fragmentation audit showing learning-limited spend percentage and overlap findings.
- [ ] Target account blueprint specifying campaign types, budgets, and naming conventions.
- [ ] Audience exclusion list and CAPI/pixel verification sign-off.
- [ ] 7-day phased cutover schedule with rollback criteria.
