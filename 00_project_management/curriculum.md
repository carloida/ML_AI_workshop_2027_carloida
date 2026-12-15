# Curriculum Baseline

Status: **Provisional pending academic-resource and audience review**

## Workshop promise

By the end of two days, participants should be able to frame a business problem, choose an appropriate analytical approach, collaborate effectively with AI-assisted development tools, inspect and validate the resulting solution, and explain its business implications and limitations.

## Audience assumptions to validate

The cohort may include engineers, analysts, managers, and business professionals with uneven experience in mathematics and programming. Core content therefore assumes familiarity with spreadsheets and business processes, but not prior Python, SQL, machine learning, or optimization expertise. Advanced derivations belong in appendices and reference notebooks unless the audience assessment justifies them in the core path.

## Program-level learning outcomes

Participants will be able to:

1. Distinguish descriptive, diagnostic, predictive, prescriptive, and automated decision approaches.
2. Translate a business need into data, target, constraints, metrics, and acceptance criteria.
3. Explain the mathematical intuition behind representative regression, tree, neural-network, transformer, econometric, and optimization methods.
4. Recognize leakage, overfitting, look-ahead bias, invalid causal claims, infeasible optimization, and unsafe automation.
5. Use Codex or Claude Code to plan, build, test, troubleshoot, and improve a scoped analytical solution.
6. Interpret model, dashboard, optimization, and economic outputs in operational and commercial terms.
7. Identify security, privacy, governance, and human-review requirements before enterprise use.

## Day 1 learning arc — AI and applied machine learning

| Block | Core outcome | Evidence during workshop | Practical connection |
|---|---|---|---|
| AI and analytics landscape | Select the right analytical category for a business question | Scenario classification exercise | All practicals |
| Regression, trees, and features | Explain how inputs become predictions and how model families differ | Annotated prediction and split examples | Practical 3; Day 2 demand model |
| Evaluation and generalization | Choose metrics and identify leakage or overfitting | Threshold and train/test exercises | Practical 3 |
| Tensors, neural networks, and CNNs | Trace data shape and a forward computation | Tensor and convolution calculations | Image-pattern demonstration |
| Optimization in learning | Explain loss, gradients, and backpropagation conceptually | Gradient-descent simulation | Neural networks and transformers |
| Transformers, LLMs, and agents | Trace tokenization, attention, tool use, and control boundaries | Simplified attention and agent workflow | Practical 2 and AI-assisted development |
| Practical 1 | Turn a spreadsheet process into governed data and BI outputs | Working ETL/database/dashboard slice | Excel to BI |
| Practical 2 | Build a controlled email-intelligence workflow | Structured extraction and reviewed report | Agentic email assistant |
| Practical 3 | Build and validate an end-to-end prediction application | Reproducible pipeline and dashboard | Machine-learning application |

## Day 2 learning arc — optimization and managerial economics

| Block | Core outcome | Evidence during workshop | Practical connection |
|---|---|---|---|
| Optimization foundations | Formulate decision variables, objective, constraints, and feasibility | Small graphical optimization problem | Practicals 4 and 5 |
| Enterprise capital allocation | Explain diversification using expected value, variance, covariance, scenarios, and liquidity | Allocate capital across inventory, capex, and liquid reinvestment | Practical 4 |
| Robust frontiers, downside risk, and hedging | Compare optimized and realized allocations; apply shrinkage, risk limits, and exposure-specific hedges without look-ahead bias | Frontier, expected-shortfall, and hedge exercise | Practical 4 |
| Causal demand estimation and elasticity | Specify direct/inverse demand, distinguish association from causal response, and compute local elasticity | Regression, identification check, and elasticity calculation | Practical 5A |
| WTP, WTA, surplus, and ZOPA | Match buyer and seller reservation values to one transaction, test whether trade is feasible, and allocate surplus | Negotiation scenarios with no-deal and uncertainty cases | Practical 5B |
| Pricing and profit optimization | Connect demand, marginal revenue, marginal/opportunity cost, capacity, revenue, and profit | Boundary checks and sensitivity analysis | Practical 5A |
| Practical 4 | Optimize and validate enterprise capital allocation and targeted hedges | Inventory/capex/liquid-reinvestment dashboard with solver status, holdout results, and downside-risk limits | Capital allocation and hedging |
| Practical 5 | Estimate demand and simulate price/negotiation choices using the BT5101 computation rules | Interpretable model, identification statement, and decision dashboard | Pricing and ZOPA |

## Core versus optional depth

Core slides emphasize intuition, one transparent numerical example, business use, failure modes, and practical linkage. Robust allocation, estimation error, holdout validation, and downside-risk limits are core to Practical 4. For Practical 5, diagnosing price endogeneity and selecting a credible identification path are core; the full 2SLS derivation and advanced tests remain optional depth. Other optional material includes detailed statistical inference, PCA/SVM/isolation forest, deeper CNN feature-map analysis, full backpropagation derivations, advanced transformer training, short selling, option pricing/Greeks, and advanced tail estimation.

## Assessment approach

Use lightweight evidence rather than a high-stakes exam: opening diagnostic questions, short concept checks, practical checkpoints, interpretation prompts, validation checklists, and a final business-problem formulation exercise. The exact rubric remains a Phase 1 decision.
