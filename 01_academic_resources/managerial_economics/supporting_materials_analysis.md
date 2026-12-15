# Managerial Economics Supporting Materials Analysis

Status: **Complete inventory and selective-use assessment**

Source directory: `C:\Users\Carlo\Desktop\BT5101_managerial_econ`

Reviewed: 2026-12-15

## Purpose

This register covers every substantive file in the BT5101 source directory. It separates the authoritative lecture sequence from computational aids, cases, student work, datasets, and supplementary papers. The originals remain outside GitHub until redistribution rights and confidentiality are confirmed.

Reuse labels:

- **Adopt:** method or definition can become project policy.
- **Adapt:** useful structure that must be rewritten for the workshop.
- **Validate:** code or data requiring reproducibility, quality, and rights checks.
- **Reference:** background only.
- **Exclude:** do not distribute or use as an executable project input.

## Authority order

1. `L1.pdf` through `L10.pdf`, with `L6_DID.pdf` as Lecture 6.
2. Associated lecture notebooks for implementation.
3. Lecture examples and assigned case documents.
4. Student projects, homework, and supplementary papers as non-authoritative illustrations.

## Core lecture files

| File | Assessment | Project use | Status |
|---|---|---|---|
| `L1.pdf` | Managerial analytics, causality, bias, and decision framing. | Core question-selection and causal-language policy. | Adopt |
| `DBA5101_L1.pdf` | Duplicate or close variant of L1. | Retain as provenance; use `L1.pdf` as canonical unless a slide-level difference becomes relevant. | Reference |
| `L1. Introduction.pptx` | Editable 24-slide introduction variant. | Visual/structural reference only; PDF lecture content governs interpretation. | Reference |
| `L2.pdf` | Demand, cost, market structure, monopoly, surplus, WTP. | Core economic and computation foundation. | Adopt |
| `L3.pdf` | Regression, controls, inference, endogeneity. | Core distinction between association and causal interpretation. | Adopt |
| `L4.pdf` | IV/2SLS, relevance, exclusion, and diagnostics. | Core causal-demand guardrail; detailed derivations can be optional. | Adopt |
| `L5.pdf` | Potential outcomes and randomized experiments. | Experiment-design option for price/offer response. | Adopt |
| `L6_DID.pdf` | Difference-in-differences and parallel trends. | Quasi-experimental option for rollout/policy changes. | Adopt |
| `L7.pdf` | Uniform/segment pricing, MR=MC, elasticity, welfare. | Practical 5A pricing core. | Adopt |
| `L8.pdf` | First-degree and nonlinear pricing, two-part tariffs, self-selection. | Optional menu-design depth. | Adapt |
| `L9.pdf` | Formal second-degree screening, WTP functions, participation and IC. | Practical 5B WTP/surplus foundation and advanced menu design. | Adopt/Adapt |
| `L10.pdf` | Multi-armed bandits, regret, epsilon-greedy, UCB. | Optional sequential experimentation module. | Adapt |

The detailed interpretation is in [complete lecture analysis](complete_lecture_analysis.md).

## Lecture notebooks

| File | What it contains | Reuse decision and required changes | Status |
|---|---|---|---|
| `Lecture 2.ipynb` | Compact numerical/graphical examples for microeconomics, cost, marginal revenue, and surplus. | Rebuild as tested functions with explicit units and numerical assertions. | Validate/Adapt |
| `Lecture 3.ipynb` | Regression examples and stored outputs. | Use for teaching patterns only; add a clear data-generating process and separate predictive from causal conclusions. | Validate/Adapt |
| `Lecture 4.ipynb` | Synthetic endogeneity, OLS versus IV/2SLS, first stage, diagnostics, and visual comparison. | Strong teaching candidate. Use a proper IV library, pin versions, avoid ad hoc “Hausman” rules, and test recovery of known parameters. | Validate/Adapt |
| `Lecture 7.ipynb` | Pricing, elasticity, revenue/profit, and welfare calculations. | Refactor into reusable demand/pricing functions and test analytical solutions against numerical optimization. | Validate/Adapt |

## Causal-inference examples and supplementary papers

| File | Assessment | Project use | Status |
|---|---|---|---|
| `L6_Example1.pdf` | Applied DID illustration accompanying L6. | Instructor example for mapping treatment, control, pre, and post. | Reference |
| `L6_Example2.pdf` | Second applied DID illustration. | Contrast design quality and threats across examples. | Reference |
| `An Introduction to Synthetic Controls_With Applications in R.pdf` | External method reference on synthetic control. | Advanced alternative when one/few treated units and a donor pool exist; not core. Verify citation and distribution rights. | Reference |
| `propensity_in_R.pdf` | External propensity-score implementation reference. | Optional confounding-adjustment background; do not imply it solves unmeasured confounding. | Reference |
| `Pricing_under_LLM_Human_Collaboration.pdf` | Supplementary paper connecting pricing and human–LLM collaboration. | Inform governance, workflow, and research discussion; not authority for core computations. | Reference |

## Group Project 1 — demand/price analysis materials

| File | Assessment | Project use | Status |
|---|---|---|---|
| `Group Project 1 (1).pdf` | GP1 task or briefing document. | Understand applied problem structure and expected analysis. | Reference |
| `Data-GP1 (1).csv` | 209,697 rows × 10 columns: seats, net price, dates, train, cumulative sales, cabin/trip/customer flags. | Realistic demand/pricing schema. Do not copy to GitHub until ownership and confidentiality are confirmed. | Validate/Restricted |
| `GP1/Final/Data-GP1.csv` | Same 209,697 observations with an additional row/index field. | Duplicate working copy; prefer one controlled source if authorized. | Validate/Restricted |
| `assignment_groupproject1_BT5101.ipynb` | Code-only GP1 analysis with stored outputs. | Compare feature engineering and model choices; not authoritative. | Reference |
| `project01.ipynb` | GP1-style analysis notebook with cleaning, models, and outputs. | Mine implementation ideas only after code review. | Validate/Adapt |
| `final_tung_project1ECON.ipynb` | Alternative GP1 analysis with stored results. | Non-authoritative comparison of approaches. | Reference |
| `GP1/Final/project01-1.ipynb` | Final analysis notebook with extensive outputs. | Review for reproducible preprocessing and demand specification; remove local paths and duplicated outputs if adapted. | Validate/Adapt |
| `GP1/Final/Project01_Group09.pdf` | Completed student project report. | Personal/class example only; do not redistribute or treat conclusions as source truth. | Exclude from distribution |
| `GP1/Final/Ref code - mine 2sls.py` | Standalone 2SLS reference code. | Review for estimator correctness and data assumptions; use maintained IV libraries in final project. | Validate/Reference |
| `GP1/Final/ols_model4_summary.png` | Rendered regression summary image. | Output evidence only; not machine-readable authority and not needed in GitHub. | Exclude |

## Group Project 2 — DID case materials

| File | Assessment | Project use | Status |
|---|---|---|---|
| `GP2_Objective.pdf` | Project objective. | Establish intended evaluation question. | Reference |
| `GP2_Case.pdf` | Applied case context. | Candidate instructor case after rights review. | Reference |
| `GP2_DataGlossary.pdf` | Variable definitions for project data. | Required if the case is reproduced in an authorized environment. | Reference |
| `GP2/Example/Project2Data.xls` | Legacy Excel dataset. | Keep only for provenance; use the `.xlsx` copy after confirming equivalence. | Validate/Legacy |
| `GP2/Example/Project2Data.xlsx` | Modern workbook copy of project data. | Preferred technical source if case use is authorized; validate sheets, ranges, missingness, and date types. | Validate/Restricted |
| `GP2/Example/Fin. Project02-1.ipynb` | Cleaning, trend plots, parallel-trend checks, and DID regressions. | Useful DID workflow pattern; refactor and correct uncertainty/diagnostics before reuse. | Validate/Adapt |
| `GP2/Example/Project_2 (Group 23).ipynb` | Alternative student implementation and outputs. | Compare methods only; not authoritative. | Reference |
| `GP2/Example/Fin. DBA5101_Project02.pdf` | Completed project report. | Personal/class reference; do not redistribute. | Exclude from distribution |
| `GP2/Example/Project 2 (Group 23).pdf` | Alternative completed report. | Personal/class reference; do not redistribute. | Exclude from distribution |

## Group Project 3 — pricing/bandit materials

| File | Assessment | Project use | Status |
|---|---|---|---|
| `GP3-Data/Task/GP3_Task.pdf` | Project task. | Understand pricing/decision objectives. | Reference |
| `GP3_Task (1).pdf` | Duplicate copy of the task. | Provenance only. | Reference |
| `GP3-Data/Task/GP3_DataDictionary.pdf` | Data definitions. | Required interpretive reference if the data are used. | Reference |
| `GP3_DataDictionary (1).pdf` | Duplicate dictionary. | Provenance only. | Reference |
| `GP3-Data/Task/GP3_Data.csv` | 480 rows × 7 columns: date, region, unit price, quantity, distance, delivery fee, discount. | Small pricing dataset. Useful for a schema prototype, but too small for confident flexible demand models without pooling/regularization. | Validate/Restricted |
| `GP3_Data (1).csv` | Duplicate of the 480-row dataset. | Use one controlled copy only if authorized. | Validate/Restricted |
| `GP3.ipynb` | Pricing project analysis with stored outputs. | Review demand, optimization, and validation logic; do not trust outputs without rerun. | Validate/Adapt |
| `GP3 (1).ipynb` | Byte-equivalent or apparent duplicate of `GP3.ipynb`. | Retain provenance; avoid maintaining both in a derived project. | Reference |
| `project03.ipynb` | Additional pricing analysis. | Mine reusable functions after code and causal-claim review. | Validate/Adapt |
| `project03_addMAB.ipynb` | Pricing project extended with multi-armed bandit logic. | Candidate advanced demonstration; add policy constraints, regret evaluation, seeds, and off-policy/simulation validation. | Validate/Adapt |

## Homework and assessed submissions

| File | Assessment | Project use | Status |
|---|---|---|---|
| `DBA5101_HW2-2.pdf` | Homework specification or course copy. | Instructor reference for expected depth. | Reference |
| `econ_homework2.pdf` | Completed or working homework material. | Personal learning reference; do not redistribute as workshop content. | Exclude from distribution |
| `H2 LIN FRANKIE YANG.pdf` | Named assessed submission by another student. | No project reuse; retain only in the user's private source collection. | Exclude |

## Technical findings

- The GP1 datasets appear in two copies with one additional index column. A derived workflow should identify one canonical source and document the difference.
- `Project2Data.xls` and `.xlsx` are legacy/modern format variants. Do not assume equality without sheet- and cell-level comparison.
- `GP3.ipynb` and `GP3 (1).ipynb`, and the GP3 CSV/task/dictionary pairs, appear duplicated. Avoid carrying duplicates into a workshop repository.
- Many notebooks contain stored outputs and local exploratory logic. They require clean-environment execution, dependency pinning, fixed seeds, data-path cleanup, and tests.
- The Lecture 4 notebook contains multiple IV implementations and some heuristic diagnostic language. The final version should use a maintained estimator and formally defined tests.
- Student reports and named homework are not methodological authority and create distribution/academic-integrity concerns.

## Rights and privacy findings

- Lecture decks, cases, papers, student work, and data should not be pushed to GitHub without documented permission.
- The GP1 rail/customer data and other applied datasets may be proprietary even if direct personal identifiers are absent.
- A data dictionary or removal of an index does not establish that a dataset is anonymous, public, or licensed for redistribution.
- Final workshop examples should use synthetic data with known causal and economic parameters unless an approved sanitized enterprise dataset is supplied.

## Approved reuse plan

1. Adopt the lecture definitions and computation rules recorded in the detailed and concise analyses.
2. Rebuild the best lecture-notebook examples as small, tested, synthetic demonstrations.
3. Use GP1/GP2/GP3 only to inform schemas, workflows, and exercise realism; do not copy conclusions or student prose.
4. Design synthetic demand data with known price elasticity, confounding, cost, WTP/WTA, and treatment effects so results can be verified.
5. Keep IV, DID, nonlinear pricing, and bandits available as graduated depth; do not require all methods in the two-day core.
6. Require rights, privacy, and academic-integrity approval before any original source file enters GitHub or participant materials.
