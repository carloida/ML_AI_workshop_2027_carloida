# Quantitative Risk Management Supporting Materials Analysis

Status: **Complete inventory and selective-use assessment**

Source directory: `C:\Users\Carlo\Desktop\QUANTRISK`

Reviewed: 2026-12-15

## Purpose

This register covers every substantive file in the QUANTRISK source directory. It distinguishes methodological authority from examples, prior student work, data, and serialized artifacts. The original files remain outside GitHub until redistribution rights and confidentiality are confirmed.

Reuse labels:

- **Adopt:** method or definition can be carried into project policy.
- **Adapt:** useful pattern, but must be rewritten for the enterprise workshop.
- **Validate:** potentially reusable code/data that requires technical and rights review.
- **Reference:** useful background or traceability, not a build input.
- **Exclude:** do not use as an executable or distributable project input.

## Authority order

1. Weekly lectures and syllabus.
2. Assignments and reviewer documents as clarification.
3. Lecture notebooks as implementation patterns.
4. Student submissions, datasets, saved outputs, and model artifacts as examples only.

## Core lecture and program files

| File | Assessment | Project use | Status |
|---|---|---|---|
| `DBA5109 syllabus.pdf` | Course scope, learning outcomes, assessment context, and reading orientation. | Confirm intended breadth and sequence; it does not override the weekly mathematical treatment. | Reference |
| `week 1 prelecture.pdf` | Risk framing, classification, logistic regression, prediction-to-action. | Day 1 ML and decision-threshold foundation. | Adopt |
| `week 2.pdf` | Encoding, regularization, validation, metrics, imbalance. | Leakage-safe modeling and evaluation policy. | Adopt |
| `week 3.pdf` | Payoff thresholds, trees, bagging, random forests, boosting. | Decision economics and optional ensemble comparison. | Adopt |
| `week 4.pdf` | Forwards, futures, options, no-arbitrage, delta, volatility. | Exposure-matched operational hedging; option content is appendix depth. | Adapt |
| `week 5 prelecture.pdf` | Delta hedging, sensitivities, and dynamic volatility preparation. | Optional hedging/volatility instructor reference. | Reference |
| `week 5.pdf` | EWMA, ARCH/GARCH, calibration, variance targeting. | Optional changing-risk demonstration after data-sufficiency review. | Adapt |
| `week 7 prelecture.pdf` | Neural networks, volatility surface application, embeddings, LLM use. | Neural-network and unstructured-risk foundations. | Adapt |
| `week 9 (1).pdf` | MPT, covariance, diversification, GMV, frontier, tangency, CAPM. | Core enterprise capital-allocation mathematics. | Adopt |
| `week 10 (2).pdf` | Closed forms, estimation, realized frontiers, dimensionality. | Out-of-sample evaluation and plug-in warning. | Adopt |
| `week 11 (1).pdf` | Robust estimates, shrinkage, constraints, VaR, ES. | Robust allocation and downside-risk controls. | Adopt |
| `week 12.pdf` | Recency weighting, normal approximation, EVT, integrated framework. | Stress testing, reserves, tail-risk appendix. | Adopt |

The detailed interpretation is in [complete lecture analysis](complete_lecture_analysis.md).

## Assignments and review documents

| File | Assessment | Project use | Status |
|---|---|---|---|
| `HW1/Assignment 1.pdf` | Classification/data-preparation assignment tied to LendingClub. | Instructor reference for exercise structure; do not copy as participant assessment. | Reference |
| `Assignment 2.pdf` | Quantitative-risk assignment covering later analytical topics. | Check expected computational depth and potential practice questions. | Reference |
| `HW2/Assignment_2_CARLO IDA_A0318760B.pdf` | Completed student submission containing personal authorship and assessed work. | Personal reference only; do not redistribute or present as authoritative solution. | Exclude from distribution |
| `quantitative_risk_management_midterm_FULL_DETAILED_MASTER (1).pdf` | Consolidated midterm-oriented review material. | Instructor refresher and terminology cross-check; weekly lectures take precedence. | Reference |
| `reviewers/QRM_Week3_Reviewer.pdf` | Week 3 reinforcement and worked explanation. | Clarify payoff threshold and tree/ensemble concepts. | Reference |
| `reviewers/quantitative_risk_management_week1_week2_FULL_reviewer.pdf` | Weeks 1–2 reinforcement. | Instructor preparation and participant remediation ideas. | Reference |

## Notebooks and implementation patterns

| File | What it contains | Reuse decision and required changes | Status |
|---|---|---|---|
| `lecture_codes_logistic_regression.ipynb` | Logistic-regression preparation, fitting, prediction, evaluation, and lecture outputs. | Refactor into clean train/validation/test functions; remove source-path assumptions; add calibration, payoff thresholding, seeds, and tests. | Validate/Adapt |
| `HW1/assignment_1_checkpoint.ipynb` | A 95-cell checkpoint with data cleaning and classification work on the full LendingClub schema. | Useful as a checklist of preprocessing issues; too course-specific and large for direct workshop use. | Reference |
| `HW2/Assignment2-Q7_CARLO_IDA_A0318760B.ipynb` | Four-code-cell answer with stored outputs for a specific assignment question. | Personal solution evidence only; inspect concepts if needed, but do not distribute as a template. | Exclude from distribution |
| `q3_solution.ipynb` | Return preprocessing; mean/covariance estimation; GMV, tangency, no-short tangency, evaluation, and efficient-frontier plots. | Best reusable allocation pattern. Replace financial returns with enterprise scenario outcomes; expose solver status; separate train/holdout; add feasibility and unit tests. | Validate/Adapt |

No notebook is treated as authoritative merely because it executes. All code must be rerun in a clean environment before reuse.

## Datasets and dictionaries

| File | Shape or role | Assessment | Status |
|---|---|---|---|
| `HW1/lendingclub_data_dictionary.xlsx` | Variable dictionary for the LendingClub dataset. | Useful for schema interpretation only. Validate licensing and ensure no participant-identifying fields are used. | Reference |
| `HW1/lendingclub_full_data_set_no_id.csv` | 24,999 rows × 132 columns. | Large course dataset with extensive credit fields. Not required for the enterprise workshop; source rights and privacy must be confirmed before any copy. | Exclude from repository |
| `lendingclub_traindata.csv` | 7,000 rows × 5 columns. | Compact lecture training split for home ownership, income, DTI, FICO, and loan status. Can guide a synthetic schema. | Reference |
| `lendingclub_valdata.csv` | 3,000 rows × 5 columns. | Intended validation split, but header contains `homw_ownership`, inconsistent with train/test. Correct only in a derived, documented copy. | Validate |
| `lendingclub_testdata.csv` | 2,290 rows × 5 columns. | Intended final evaluation split. Preserve untouched if reproducing lecture results. | Validate |
| `gp_data_1986_to_2015.csv` | 360 monthly rows × 46 market/industry columns. | Supports portfolio examples and `q3_solution.ipynb`. Historical financial data should not become the final enterprise dataset. | Reference |

## Saved portfolio artifacts

| File | Assessment | Project use | Status |
|---|---|---|---|
| `portfolio_artifacts/final_portfolio_weights.csv` | Ranked 43-industry weights. | Schema example for allocation tables and dashboard export. | Adapt |
| `portfolio_artifacts/final_portfolio_weights.json` | JSON equivalent of the weight table. | API/output-format example only. | Adapt |
| `portfolio_artifacts/portfolio_concentration_metrics.json` | HHI, effective holdings, max/min weight, nonzero count, and weight sum. | Reuse metric definitions after unit tests; rename “holdings” to “allocations” in enterprise context. | Adopt/Adapt |
| `portfolio_artifacts/portfolio_artifact.json` | Rich metadata, data summary, selected strategy, weights, concentration, dashboard guidance, and optional artifacts. | Useful interface contract. Correct the inconsistency between metadata implying shorting and selected effectively nonnegative weights; derive metadata from enforced constraints. | Validate/Adapt |
| `portfolio_artifacts/portfolio_engine.joblib` | Serialized Python object. | **Never deserialize during intake.** Pickle/joblib can execute code. Retain only hash and provenance unless recreated from reviewed source in a controlled environment. | Exclude |

## Technical and rights findings

- The source corpus contains copyrighted lecture materials and assessed/student work. The repository should contain analysis and original workshop derivatives, not copies of the originals, unless permission is documented.
- The full LendingClub dataset may contain sensitive or license-restricted fields even though an explicit ID column was removed. “No ID” does not establish anonymity or redistribution rights.
- Notebook outputs reflect prior environments and may not be reproducible. Package versions, seeds, data paths, and solver settings need to be pinned.
- Saved portfolio files demonstrate useful concentration and dashboard concepts, but the financial-market asset universe conflicts with the workshop's enterprise-capital emphasis.
- The `.joblib` artifact is an executable serialization risk and is not needed because readable JSON/CSV outputs exist.

## Approved reuse plan

1. Adopt lecture definitions, allocation equations, robustness principles, and downside-risk guardrails.
2. Refactor only the generic mathematical patterns from `q3_solution.ipynb` and the logistic notebook.
3. Generate synthetic enterprise data for inventory, capex, and liquid reinvestment rather than distributing course datasets.
4. Reuse concentration metrics and artifact schemas after tests and terminology changes.
5. Keep options, dynamic volatility, and EVT as optional depth unless the final business scenario justifies them.
6. Do not copy assessed submissions, raw lecture decks, full data, or serialized models into GitHub without explicit rights approval.
