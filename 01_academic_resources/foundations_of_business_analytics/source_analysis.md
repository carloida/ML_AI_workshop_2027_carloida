# BT5106 Foundations of Business Analytics: Day 1 source analysis

Status: source reviewed for workshop design, 2026-12-16. The 15 original PDFs remain outside this repository pending distribution-rights review. This is a paraphrased, project-specific analysis, not a replacement for the lectures. Page references below use PDF page numbers (1-based), which may differ from slide numbers. The two “Before Class” files were compared with their “After Class” counterparts; use the latter as the default teaching source where they differ.

## Executive synthesis

Long Zhao's BT5106 sequence teaches predictive analytics through **Data + Loss + Structure + Constraint**. This is an excellent backbone for the workshop's Day 1 ML arc: first define the decision and observation unit, then choose an error measure that reflects the business cost, then select a model family, then constrain complexity and test on data the model did not use. The course repeatedly emphasizes that more data and features are useful only if they resemble the deployment setting and are available at prediction time; low training error is easy to obtain and does not prove business value.

The workshop should translate this into one running manufacturing example: at the start of a shift, predict whether a batch will fail final quality checks, using only sensor, recipe, maintenance, and shift information available at that moment. A missed defect and an unnecessary hold have different costs. A baseline, logistic regression, shallow tree, and one tree ensemble can be compared using chronological train/validation/test partitions, calibrated probabilities, cost-aware thresholds, and a final untouched holdout. The practical output is a small, inspectable decision-support app with a prediction, proposed hold/review action, cost assumptions, model comparison, and an explanation whose limits are explicit. This scenario is a **provisional design choice** until the sponsor selects Practical 3's real process and data.

## Source inventory and relevance

| PDF (original folder) | Pages | Source contribution | Workshop use |
|---|---:|---|---|
| `1 Introduction 2025 After Class.pdf` | 63 | Analytics categories; supervised-learning frame; data rows/columns; distribution similarity; Data + Loss + Structure + Constraint (pp. 19–35, 36–52, 62) | D1-M01, Practical 1 data handoff, Practical 3 framing |
| `2 Loss Function and Linear Regression 2025 After Class.pdf` | 83 | Business loss, asymmetric errors, mean/median/quantile under L2/L1/pinball loss; linear structure; prediction versus inference (pp. 16–50, 51–83) | D1-M02/M04 and threshold simulator; pricing bridge |
| `3 Bias-Variance Tradeoff 2025 After Class.pdf` | 82 | Feature and target design, residual diagnostics, relative-error caution, repeated-sample bias/variance and overfit (pp. 21–27, 31–59, 65–82) | D1-M03/M04, Practical 3 feature audit |
| `4 Regularization 2025 After Class.pdf` | 83 | Prediction-time availability, leakage, variance control, LASSO/Ridge constraint and penalty views, standardization and delivery-time case (pp. 11–21, 26–45, 46–83) | D1-M03/M04; optional regularization exercise |
| `5 Project 1 2025 After Class.pdf` | 85 | Validation versus test, cross-validation, baselines, decision KPI alignment, portfolio-overfitting project (pp. 31–63, 65–85) | Practical 3 evaluation contract; Day 2 capital bridge |
| `5 Project 1 2025 Before Class.pdf` | 86 | Earlier version of the above; largely overlapping with small wording and page shifts | Provenance and comparison only; use after-class version by default |
| `6 Tree and Quiz 1 2025 After Class.pdf` | 90 | KNN limits, recursive split by loss reduction, shallow-tree interpretability, association versus causation, quiz review (pp. 14–51, 54–90) | D1-M02/M05 and tree split visual |
| `6 Tree and Quiz 1 2025 Before Class.pdf` | 88 | Earlier version of the above, with substantially overlapping examples | Provenance and comparison only |
| `7 Enhancement to Tree 2025 After Class.pdf` | 51 | Depth, minimum leaf size, pruning, split-candidate restrictions, categorical encoding (pp. 14–45) | D1-M02/M05; Practical 3 tree tuning |
| `8 Enhancement of Tree 2025 After Class.pdf` | 86 | Bagging, extra trees, random forest, Gini/entropy, boosting and surrogate losses (pp. 11–34, 36–86) | D1-M02/M04; ensemble demonstration |
| `9 Interpretability and Overfitting in Validation 2025 After Class.pdf` | 77 | Glassbox/blackbox, feature importance, LIME, SHAP, validation-selection optimism (pp. 31–62, 65–77) | D1-M05, Practical 3 model card and test policy |
| `12 Logistic Regression + SVM & Other Losses & Review for Quiz 2 2025 After Class.pdf` | 100 | Logistic loss and probabilities, SVM margins, imbalanced classification, ROC/AUC, project expectations (pp. 4–49, 51–75, 78–100) | D1-M02/M04; SVM as optional depth |
| `FBA_quiz2_v2.pdf` | 44 | Image-heavy review/quiz aid: extractable page headings cover tree splitting (pp. 1–6), ensembles and classification trees (pp. 7–26), explanations (pp. 27–34), logistic/SVM and miscellaneous review (pp. 35–44). Extraction returned only about 804 characters overall. | Topic outline only; visual/OCR review of figures and questions required before reuse |
| `PortfolioOptimization-2025.pdf` | 7 | Explicitly uses portfolio optimization as a lens on regression overfitting, LASSO/Ridge and forward validation, not an ML trading promise (pp. 1–7) | Day 1 regularization to Day 2 capital allocation bridge |
| `Optimization Algorithm Specialist.pdf` | 2 | LNG scheduling, storage, inventory and constrained optimization role description; not a BT5106 ML lecture | Optional operations case inspiration, not methodological authority |

The lecture set skips numbered sessions 10–11 in this folder. Do not infer that those topics were covered from the available PDFs. The project/quiz artifacts are supplemental, and the job description is contextual rather than instructional evidence.

## What changed in the before/after lecture pairs

These are revisions of the same sessions, not separate modules. The comparison below uses extracted slide text and PDF page numbering; visual-only edits may not appear in text extraction.

| Pair | Material after-class changes | Effect on this workshop |
|---|---|---|
| Project 1 (86 pages before, 85 after) | The after-class deck removes a brief optional mathematical aside and a two-page invoice-dispute cross-validation example. It expands the explanation of scaling important LASSO features and when that prior knowledge helps (around pp. 20–26). It adds detail to the Bitcoin naive benchmark, a further product-level loss/KPI example, and labels benchmark and project-failure material as isolated topics (around pp. 50–57). Validation/test and rolling-window portfolio concepts remain in both versions. | Keep feature scaling as a carefully validated optional extension; teach a simple benchmark and the business decision KPI in the core path. Do not require the removed invoice example. |
| Tree and Quiz 1 (88 pages before, 90 after) | The after-class deck adds a recap slide on benchmarks, causal association, and KPI mismatch (p. 12), expands nearest-neighbor/kernel intuition (around pp. 16–20), adds an explicit two-feature tree split example (p. 41), and fills in explanations or answers in several quiz-review slides (especially pp. 75–89). The main tree-construction and bias/variance sequence remains the same. | Use the explicit split-by-loss example in the core lesson. Keep KNN/kernel and detailed quiz answers as optional instructor reference. Reinforce benchmark and association-versus-causation checks. |

Across both pairs, the after-class versions mainly clarify examples and add review answers. They do **not** change the central Data + Loss + Structure + Constraint framework or justify a different Practical 3 architecture. The site summarizes the teaching implications; it does not display a slide-by-slide version history.

## Theoretical spine for the workshop

### 1. Start with data and deployment time

One row must correspond to a decision unit (for example, one batch at the start of a shift). Specify the target, decision time, horizon, candidate features, source system, missingness, and whether each feature is known then. BT5106 stresses that past and future must share enough of the relevant data-generating conditions for learning to transfer; more rows do not repair a process change, and more columns can increase estimation noise (Introduction pp. 31–52; Regularization pp. 11–21). In Practical 1, converting Excel to a database and Power BI should establish stable keys and timestamps; the ML lab must consume only the columns valid at prediction time. A final quality disposition, post-shift rework code, or future maintenance event is leakage.

For time-ordered plant data, use chronological splits and avoid random cross-validation across adjacent periods, batches from the same campaign, or later process revisions. A random split is appropriate only if exchangeability is defensible. Fit imputers, encoders, scalers, feature selection, calibration, and model tuning inside the training/validation procedure, never on the test period.

### 2. Make the loss match the decision

BT5106 derives why a constant prediction minimizing squared error is a mean, absolute error a median, and asymmetric pinball loss a quantile (Loss Function pp. 32–50). The important business lesson is that a mathematically convenient metric can reward the wrong behavior. If under-forecasting spare parts causes downtime while over-forecasting incurs carrying cost, the target quantile should be chosen from an explicit cost ratio. Relative error or MAPE weights small actual values heavily and can be unstable at zero (Bias-Variance pp. 21–27).

For batch-quality classification, compare calibrated probabilities and choose an action threshold from missed-defect and false-hold costs on validation data. With calibrated risk `p`, a hold action with false-hold cost `C_FP` and release with missed-defect cost `C_FN` gives the simple stylized threshold `p >= C_FP / (C_FP + C_FN)` when those are the only conditional costs. In real operations, include review capacity, confirmatory-test performance, and downstream consequences. Report confusion counts, precision/recall, calibration, and realized decision cost. Raw accuracy and an automatic 0.50 cutoff are insufficient on imbalanced events (Logistic/SVM pp. 51–75).

### 3. Separate model structure from constraints

Linear regression and logistic regression offer a transparent baseline: `ŷ = β₀ + xᵀβ` for a continuous target and `p = 1/(1+exp(-(β₀+xᵀβ)))` for binary classification. BT5106 presents logistic regression as a linear score trained with binomial deviance/negative log likelihood (Logistic/SVM pp. 6–28). A tree partitions the feature space recursively by reducing a node loss; its depth, minimum leaf count, and candidate splits control complexity (Tree pp. 31–42; Enhancement pp. 14–34). Random forests average diverse trees, while boosting incrementally adds trees to reduce a differentiable objective (Enhancement of Tree pp. 11–34, 51–86). These are different inductive structures; there is no universally superior family.

LASSO and Ridge constrain or penalize coefficients and can reduce prediction variance. LASSO can set coefficients exactly to zero; Ridge shrinks them continuously. Standardization matters for coefficient penalties because feature units change the effective constraint (Regularization pp. 35–83; Project 1 pp. 18–30). A shallow tree is interpretable only while it remains small enough to inspect. A deep ensemble requires separate explanation and validation. SVM margins and kernels are valuable appendix material, but the 20–25 minute core ML blocks cannot support a full derivation (Logistic/SVM pp. 31–49).

### 4. Explain bias, variance, and honest evaluation

Training loss falls as a model gains flexibility, but the unseen loss may rise because the fitted pattern becomes sensitive to which historical sample happened to arrive. BT5106 uses repeated data draws to explain variance, then regularization/tree constraints to reduce it (Bias-Variance pp. 65–82; Regularization pp. 26–45). The site polynomial sandbox already demonstrates this. Explain that a single holdout curve illustrates the phenomenon; it does not estimate a universal bias/variance decomposition for the company's process.

Validation chooses hyperparameters, features, model family, and the threshold. The final test estimates the selected pipeline's performance once. Repeatedly using a public holdout to choose among many attempts creates validation overfitting or optimizer's curse; the selected validation score tends to be optimistic (Project 1 pp. 31–49; Interpretability pp. 65–77). Compare against a simple baseline, such as majority class, existing rule, last-period rate, or current operating decision. Report the difference in business cost with uncertainty and failure slices, not just a leaderboard score.

### 5. Keep explanation and causality claims narrow

BT5106 contrasts glassbox models with global importance and local LIME/SHAP explanations for complex models (Interpretability pp. 31–62). SHAP assigns contributions under a chosen background and feature-dependence assumption; correlated features can make attributions unstable or unrealistic. It explains the fitted prediction under the method's assumptions, not why the real-world defect occurred. A model trained on observational production data identifies predictive association. Day 2 demand estimation requires a separate causal identification argument before a price coefficient guides an intervention (Tree review pp. 54–57; existing BT5101 source policy).

## Teaching and practical-output map

| Workshop block | BT5106 concept | In-class demonstration | Practical artifact and acceptance evidence |
|---|---|---|---|
| D1-M01 AI/analytics landscape | Predictive versus prescriptive; Data + Loss + Structure + Constraint | Turn a plant decision into one-row/one-target specification | Problem card: decision time, label, horizon, cost, available fields |
| D1-M02 Regression and trees | Linear score, split loss reduction, baseline versus complexity | Hand-calculate a two-leaf split; compare linear and shallow tree | Baseline, logistic regression, shallow tree, one ensemble trained with same split |
| D1-M03 Features and pipelines | Residual/EDA-led features; leakage; scale for regularization | Remove a post-outcome column and watch score normalize | Time-stamped feature registry; train-only preprocessing pipeline |
| D1-M04 Evaluation | L1/L2/quantile intuition; asymmetric classification cost; validation overfit | Site cutoff and overfitting sliders; choose threshold on validation | Locked test report: counts, calibration, PR/ROC where useful, cost and uncertainty |
| D1-M05 Glass/black box and SHAP | Shallow tree, importance, local explanations, correlated-feature limits | Explain one batch with both simple rule and ensemble attribution | Model card with global/local example and explicit noncausal warning |
| D1-M09 Gradient descent | Optimizing loss and boosting's incremental updates | One manual gradient step or residual-fitting tree | Optional notebook; bridge to Day 2 constrained decision optimization |
| Practical 1 Excel to BI | Data quality and stable observation unit | Preview keys, timestamps and missingness | Clean synthetic table and data dictionary usable by Practical 3 |
| Practical 2 bounded email agent | Unstructured-to-structured inputs as features, with provenance | Extract an event from synthetic email without action | Human-reviewed structured record; never feed future/unauthorized content to ML |
| Practical 3 ML app | Full Data + Loss + Structure + Constraint cycle | Build/compare/publish one model with Codex or Claude Code | Runnable local app, training script, dataset card, model card, baseline comparison, frozen holdout output, tests |
| Day 2 capital allocation | Regression/regularization and sample noise in portfolio weights | Explain why in-sample minimum variance can be unstable | Practical 4 keeps existing QUANTRISK constraints, liquidity and out-of-sample policy |
| Day 2 pricing | Prediction versus causal inference; asymmetric decision loss | Compare predictive price association to an identified effect | Practical 5 keeps existing BT5101 causal and WTP/WTA rules |

### Proposed Practical 3 minimum viable sequence

1. Supply versioned **synthetic** batch records with explicit event time, observation time, final label, plant/line grouping and a known leakage trap. Document assumptions and class prevalence.
2. Define `C_FN`, `C_FP`, review capacity and the current operating rule before fitting. Choose one primary business loss and secondary diagnostics.
3. Split chronologically into train, validation and untouched test. Keep campaign/line grouping intact where needed. Build all preprocessing in a pipeline.
4. Fit majority/current-rule baseline, regularized logistic regression, shallow tree and a constrained forest or boosting model. Tune a small predefined search on validation only.
5. Check calibration, choose threshold on validation, freeze model and threshold, then evaluate exactly once on test. Compare per-period cost, confusion counts, calibration, and slices by line/shift.
6. Surface one prediction with evidence, uncertainty, and human review. The app should say “decision support under synthetic assumptions,” not claim production readiness or causal root cause.

The 75-minute lab needs starter, checkpoint and completed snapshots. A full model search, advanced SHAP, and deployment are instructor or appendix material until a timed novice dry run proves fit. If sponsor data are not approved, keep the synthetic demonstration and do not imply company accuracy.

## Guardrails and open work

- Preserve the master brief and existing QUANTRISK/BT5101 policies. BT5106 strengthens the Day 1 predictive-method context; it does not supersede causal pricing or risk-model requirements.
- The course's occasional sample-size or model-quality rules of thumb are teaching heuristics, not guarantees. Validate on the actual problem, time horizon and error costs.
- Do not present boosted trees as categorically better than logistic regression or a shallow tree. Show incremental cost/benefit over a baseline.
- Avoid exact unpublished charts, lecture screenshots, student data, personal anecdotes, and project/quiz answer reproductions in the public site. Paraphrase with attribution and use original synthetic examples.
- Review the 44-page image-heavy quiz visually before using it for assessment; extracted headings support its topic outline but not the diagram contents or answer validity. Check original lecture and project rights before any redistribution.
- The sponsor still needs to approve the Practical 3 scenario, data owner, prediction time, intervention/action, cost matrix, and acceptable false-alert burden. These are dependencies, not facts established by BT5106.
