# Complete Project Handoff

Last updated: **2026-12-15 (Asia/Singapore)**

GitHub destination: `https://github.com/carloida/ML_AI_workshop_2027_carloida`

Direct public reference collections:

- Quantitative Risk Management: `https://github.com/carloida/ML_AI_workshop_2027_carloida/tree/main/01_academic_resources/quantitative_risk_management`
- Managerial Economics: `https://github.com/carloida/ML_AI_workshop_2027_carloida/tree/main/01_academic_resources/managerial_economics`

To retrieve only one collection instead of the complete repository:

```powershell
git clone --filter=blob:none --no-checkout https://github.com/carloida/ML_AI_workshop_2027_carloida.git
Set-Location ML_AI_workshop_2027_carloida
git sparse-checkout init --cone
git sparse-checkout set 01_academic_resources/quantitative_risk_management
git checkout main
```

Replace the final directory in `git sparse-checkout set` with `01_academic_resources/managerial_economics` when only the managerial-economics references are needed.

Project state: **Phase 0 — Discovery and foundation**

This file is the starting point when the project is opened on another computer. It preserves the project’s purpose, authoritative sources, prior instructions, decisions, current state, limitations, and exact restart sequence.

## 1. Project objective

Build a rigorous but accessible two-day corporate workshop titled **Applied AI, Business Analytics and Decision Science**, connecting:

- artificial intelligence, traditional machine learning, neural networks, transformers, LLMs, and agentic AI;
- AI-assisted software development using Codex and Claude Code;
- data engineering, BI, email intelligence, and end-to-end ML applications;
- mathematical optimization and decision-making under uncertainty;
- enterprise capital allocation, risk measurement, and targeted hedging;
- managerial economics, demand estimation, causal inference, pricing, WTP, WTA, surplus, and ZOPA.

The final package is intended to contain two editable presentations, five functioning practical applications, interactive mathematical demonstrations, datasets, participant instructions, instructor notes, setup guidance, technical validation, and a reproducible release.

## 2. Authority order

When sources appear to conflict, apply this order:

1. [`00_project_management/master_project_brief.md`](00_project_management/master_project_brief.md) — complete original requirements and workshop scope.
2. Accepted records in [`00_project_management/decision_log.md`](00_project_management/decision_log.md) — approved interpretations or changes made after the brief.
3. Subject source analyses in [`01_academic_resources`](01_academic_resources/README.md) — authoritative mathematics, terminology, and methodological guardrails for their workstreams.
4. Curriculum, schedule, roadmap, dependencies, risks, and deliverables tracker.
5. Implementation artifacts, examples, and generated outputs.

Do not silently replace an accepted decision. Record any superseding decision with its rationale and consequences.

## 3. Non-negotiable user directions already incorporated

### Portfolio and risk workstream

- The lectures in the original `QUANTRISK` folder are the methodological source of truth.
- Workshop topics remain the same, but **stock options are not the principal investment vehicle**.
- The practical decision is how to allocate retained earnings among inventory, capital expenditure, bank/liquid reinvestment, and other approved alternatives.
- Portfolio mathematics is retained as a general capital-allocation framework.
- Inventory and capex must not be modeled as continuously tradable securities.
- Out-of-sample validation, estimation error, robust/shrunk inputs, business constraints, liquidity, and downside-risk limits are core.
- Options may appear only as optional depth or a justified exposure-specific hedge.

The binding operational interpretation is in [`source_analysis.md`](01_academic_resources/quantitative_risk_management/source_analysis.md). The full lecture sequence and every supporting file are documented in [`complete_lecture_analysis.md`](01_academic_resources/quantitative_risk_management/complete_lecture_analysis.md) and [`supporting_materials_analysis.md`](01_academic_resources/quantitative_risk_management/supporting_materials_analysis.md).

### Managerial-economics workstream

- The BT5101 lecture sequence is the methodological source of truth for demand, elasticity, pricing, WTP, surplus, and causal demand estimation.
- The workshop keeps its original demand, WTP, WTA, ZOPA, and pricing topics.
- The lectures express the seller side mainly through marginal cost, supply, and producer surplus. Workshop WTA is therefore operationalized as incremental cash cost plus opportunity cost and transaction-specific risk or constraint cost.
- For the same buyer, seller, quantity, bundle, timing, and terms, a bilateral ZOPA exists only when `WTP >= WTA`.
- Never infer a named customer’s WTP from an aggregate market-demand curve without a methodologically valid individual-level design.
- Never describe an observational price coefficient as causal without a credible identification argument.

The binding formulas and workflow are in [`source_analysis.md`](01_academic_resources/managerial_economics/source_analysis.md). The full lecture sequence and every supporting file are documented in [`complete_lecture_analysis.md`](01_academic_resources/managerial_economics/complete_lecture_analysis.md) and [`supporting_materials_analysis.md`](01_academic_resources/managerial_economics/supporting_materials_analysis.md).

### Endogeneity and causality clarification

Endogeneity is **related to causality but is not a synonym for causality**:

- Causality asks what would happen to demand if price were deliberately changed.
- Endogeneity is a condition that makes an ordinary regression coefficient unreliable for answering that causal question because a regressor is correlated with unobserved determinants in the error term.
- Common pricing causes include anticipated demand, simultaneous promotion, omitted quality, capacity, competition, measurement error, and reverse causality.
- A credible causal interpretation may require randomized pricing/offer tests, valid instruments with 2SLS, or a justified quasi-experimental design such as DID.

Teach this distinction explicitly: **endogeneity is one major reason association should not automatically be interpreted as causation**.

## 4. Current workshop design

### Day 1 — Artificial Intelligence and Applied Machine Learning

The BT5106 Foundations of Business Analytics PDF set is now mapped in [`01_academic_resources/foundations_of_business_analytics/source_analysis.md`](01_academic_resources/foundations_of_business_analytics/source_analysis.md). It anchors the supervised-learning sequence in data, loss, structure, constraints, leakage-aware validation, model comparison and decision cost. The 15 originals remain external. The image-heavy quiz has only a topic outline and needs visual review before assessment reuse. Practical 3's batch-quality scenario is provisional until the sponsor selects the process, data and error costs.

The teaching arc covers AI and analytics categories; regression and trees; features and pipelines; evaluation and generalization; transparent versus black-box models; tensors; neural networks and CNNs; gradient descent and backpropagation; transformers, LLMs, agents, and AI-assisted development.

The afternoon practicals are:

1. Excel-to-PostgreSQL/Power BI automation.
2. Controlled agentic email intelligence with human review.
3. An end-to-end machine-learning application and dashboard.

### Day 2 — Optimization and Managerial Economics

The teaching arc covers optimization formulation; enterprise capital allocation; robust frontiers, downside risk, and targeted hedging; causal demand estimation and elasticity; WTP, WTA, surplus, and ZOPA; and constrained pricing/profit optimization.

The afternoon practicals are:

4. Enterprise capital allocation and risk hedging across inventory, capex, and liquid reinvestment.
5. Causal demand estimation and pricing, followed by WTP/WTA/ZOPA negotiation analytics.

The exact time budget is in [`00_project_management/workshop_schedule.md`](00_project_management/workshop_schedule.md).

## 5. Current delivery status

Completed or established:

- Full master project brief captured without alteration.
- Repository operating instructions for Codex and Claude Code.
- Phase-gated roadmap and Phase 0 controls.
- Baseline curriculum and two-day schedule.
- Deliverables, dependencies, risks, and decision registers.
- Complete methodological analysis of the QUANTRISK source set.
- Complete methodological analysis of the BT5101 managerial-economics lecture sequence.
- Detailed lecture-by-lecture references for all 21 core decks and file-level reuse registers for all 86 substantive source files.
- Enterprise-capital-allocation reframing for Practical 4.
- Demand, elasticity, WTP/WTA, ZOPA, causality/endogeneity, and pricing computation rules for Practical 5.
- Portable handoff package and source-reconstruction instructions.

Not yet built:

- Slide-by-slide storyboards.
- PowerPoint decks and speaker notes.
- Interactive mathematical demonstrations and final visual assets.
- The five practical applications.
- Synthetic data generators and finalized practical datasets.
- Participant labs, instructor scripts, setup guide, and troubleshooting runbook.
- Technical spikes for the target delivery environment.
- Dry runs, QA reports, release packaging, and sponsor acceptance.

The detailed status is maintained in [`00_project_management/deliverables_tracker.md`](00_project_management/deliverables_tracker.md).

## 6. Open decisions that must be resolved before major implementation

The highest-priority missing inputs are:

1. Participant roles, cohort size, mathematical/programming baseline, and accessibility needs.
2. Delivery date, venue, remote/in-person mode, and available teaching hours.
3. Device ownership, Windows version, administrator rights, network/proxy restrictions, and permitted installations.
4. Delivery model: participant build, guided coding, instructor demonstration, or hybrid.
5. The concrete business scenario and dataset for each of the five practicals.
6. Enterprise-data availability, ownership, sanitization approval, and retention rules.
7. Power BI, PostgreSQL, n8n, email-provider, API-provider, and credential policies.
8. Practical 4 capital budget, inventory/capex alternatives, liquidity requirement, exposures, and risk tolerance.
9. Practical 5 transaction data, cost/opportunity-cost data, candidate demand shifters, and credible price-identification strategy.
10. Corporate presentation template, brand rules, fonts, and logo permissions.

Until these are resolved, use clearly labeled synthetic data and offline fixtures.

## 7. External source-material status

The original lecture files are **not committed**. They may be copyrighted, confidential, too large, or unsuitable for a repository whose visibility is unknown. Their contents have been converted into detailed, project-specific source analyses that are committed.

On the original laptop they were located at:

- `C:\Users\Carlo\Desktop\QUANTRISK`
- `C:\Users\Carlo\Desktop\BT5101_managerial_econ`

To preserve the originals on the next laptop, transfer them separately through an authorized private storage channel and pass their new locations to the verification script. See [`02_handoff/source_inventory.md`](02_handoff/source_inventory.md).

Do not add lecture originals, student work, confidential datasets, private emails, API keys, `.env`, credentials, or personal data to GitHub without explicit rights and a repository-visibility review.

## 8. Restart sequence on the next laptop

1. Clone the repository.
2. Open PowerShell in the cloned directory.
3. Run `powershell -ExecutionPolicy Bypass -File scripts/verify_handoff.ps1`.
4. Review this file, `AGENTS.md`, the master brief, decision log, dependencies, risk register, and deliverables tracker.
5. Transfer the two external source folders separately if continued source-level access is needed.
6. Re-run the verification script with `-QuantriskPath` and `-ManagerialEconomicsPath` pointing to the transferred folders.
7. Copy `.env.example` to `.env` only when local integrations begin; never commit `.env`.
8. Confirm the ten open decisions above before moving beyond Phase 0.
9. Continue from the roadmap’s recommended immediate sequence.

Example:

```powershell
git clone https://github.com/carloida/ML_AI_workshop_2027_carloida.git
Set-Location ML_AI_workshop_2027_carloida
powershell -ExecutionPolicy Bypass -File scripts/verify_handoff.ps1 `
  -QuantriskPath 'D:\Workshop Sources\QUANTRISK' `
  -ManagerialEconomicsPath 'D:\Workshop Sources\BT5101_managerial_econ'
```

## 9. Development rules

- Read `AGENTS.md` and `AGENT_INTEROPERABILITY.md` before making changes (shared across Antigravity, OpenAI Codex, and Claude Code).
- Run `python scripts/verify_all.py` (works on Linux, macOS, and Windows) before and after material edits, in addition to `scripts/verify_handoff.ps1` when running on Windows PowerShell.
- Work through the roadmap gates; do not jump straight to final decks or five large applications.
- Build small, tested, reusable vertical slices.
- Keep core teaching accessible and move advanced derivations into appendices or reference notebooks.
- Use synthetic or sanitized data until enterprise-data approval exists.
- Prevent data leakage, look-ahead bias, unjustified causality, infeasible optimization, and unsafe agent actions.
- Require human review for workflows with external side effects.
- Report solver status, constraint feasibility, uncertainty, assumptions, and limitations.
- Update the changelog, tracker, and relevant decisions/risks after material changes.

## 10. Git and release conventions

- The canonical remote is `origin` at the GitHub URL above.
- The initial portable baseline is on `main`.
- Use branches prefixed with `codex/` for future Codex feature work unless the user specifies otherwise.
- Do not rewrite shared history or force-push without explicit authorization.
- Keep secrets and restricted source material out of commits.
- Tag formal workshop releases only after the Phase 8 release checklist is complete.

## 11. Definition of a seamless transfer

The transfer is successful when the next laptop can:

- clone the repository without needing files from this workspace;
- locate every authoritative requirement and accepted decision;
- understand what has and has not been completed;
- reproduce the project controls and methodological rules;
- identify which external originals must be transferred separately;
- run the handoff verification script successfully;
- continue with Phase 0 or Phase 1 without reconstructing prior conversations.
