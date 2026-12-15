# Complete Quantitative Risk Management Lecture Analysis

Status: **Detailed project reference; authoritative interpretation of the QUANTRISK lecture sequence**

Source directory: `C:\Users\Carlo\Desktop\QUANTRISK`

Reviewed: 2026-12-15

## Purpose and authority

This file records a lecture-by-lecture analysis of the full QUANTRISK sequence so the workshop can be rebuilt on another computer without re-reading every deck before work resumes. It complements the shorter [source analysis](source_analysis.md), which remains the operational control document.

The lectures are authoritative for quantitative-risk terminology and methods. The workshop-specific reframing is also binding: the principal allocation decision concerns inventory, capital expenditure, liquid bank reinvestment, and other approved enterprise uses of retained earnings. Stocks and options may illustrate mathematics or hedging, but are not the main investment vehicle.

## Sequence at a glance

| Block | Decision capability | Workshop destination |
|---|---|---|
| Weeks 1–3 | Turn prediction into payoff-aware decisions and control model complexity | Day 1 ML foundations and decision thresholds |
| Weeks 4–5 | Represent and hedge factor exposures; estimate changing volatility | Optional hedging depth for Practical 4 |
| Week 7 | Model nonlinear relationships and use unstructured information | Neural-network and LLM foundations |
| Weeks 9–10 | Allocate capital using expected outcomes, covariance, and efficient sets | Core enterprise capital-allocation model |
| Weeks 11–12 | Stabilize estimates and constrain tail risk | Robustness, stress testing, reserves, VaR/ES |

## Canonical decision framework

The sequence repeatedly separates three tasks:

1. **Estimate or predict uncertain inputs.** Examples include default probability, expected return, covariance, volatility, or scenario loss.
2. **Describe feasible actions.** Examples include approve/reject, select a hedge, allocate a budget, or preserve a reserve.
3. **Choose using economics and constraints.** A probability is not a decision until it is combined with payoffs, risk appetite, and feasibility.

For the workshop, let `x_i` be capital committed to opportunity `i`, `B` the budget, and `w_i = x_i / B`. A baseline continuous formulation is:

`maximize μᵀw - λwᵀΣw`

subject to `1ᵀw ≤ 1`, `w ≥ 0`, a liquidity floor, category bounds, and operational constraints. Scenario models should replace variance with expected shortfall when inventory or capex outcomes are lumpy, asymmetric, or heavy-tailed.

## Week 1 prelecture — risk, classification, and logistic regression

**Sources:** `week 1 prelecture.pdf`; reinforced by `lecture_codes_logistic_regression.ipynb` and the Week 1–2 reviewer.

### Role in the sequence

Week 1 establishes risk management as decision-making under uncertainty and introduces a complete prediction-to-action example using credit approval. It distinguishes descriptive, predictive, and prescriptive analytics and introduces model risk versus sample risk.

### Core concepts

- Binary outcomes are represented through a conditional probability such as `Pr(Y=1|X)`.
- Logistic regression maps a linear score to `[0,1]`:
  `p(x) = 1 / (1 + exp(-(β₀ + xᵀβ)))`.
- Parameters are estimated by maximum likelihood; gradient-based optimization is an implementation method, not the economic objective.
- Coefficients act on log-odds. Predicted probability and marginal business effect depend on the operating point.
- A probability threshold converts prediction into action, but a default `0.5` threshold has no special business authority.

### Workshop translation

Use this block to teach a reusable chain: business event → target → features available at decision time → predicted probability → payoff table → threshold → monitored action. Inventory stockout, late delivery, churn, or credit examples can replace or supplement loan default.

### Guardrails

- Do not use information created after the decision time.
- Do not describe probability calibration, classification accuracy, or coefficient significance as business value.
- Separate the event definition from the action rule and state which class is treated as positive.

## Week 2 — features, regularization, validation, and classification metrics

**Source:** `week 2.pdf`.

### Role in the sequence

Week 2 explains why a fitted model can fail even when the training result looks good. It introduces encoding, multicollinearity, feature selection, regularization, train/validation/test separation, confusion matrices, ROC curves, and class imbalance.

### Core concepts

- Categorical variables require a defined reference category; redundant dummy columns create perfect multicollinearity.
- Model complexity creates a bias–variance tradeoff. L1 regularization can drive coefficients to zero; L2 regularization shrinks them continuously.
- Training data fit parameters, validation data select models or thresholds, and test data provide a final estimate. Reusing the test set converts it into development data.
- `TPR = TP/(TP+FN)` and `FPR = FP/(FP+TN)`. ROC/AUC describe ranking across thresholds but do not encode business costs.
- With imbalanced outcomes, accuracy can be high for a useless classifier.

### Workshop translation

Participants should compare a simple baseline, a regularized model, and a richer model using a leakage-safe split. The dashboard should show confusion counts and at least one payoff-sensitive metric, not only AUC.

### Guardrails

- Preprocessing must be fitted on training data only.
- Threshold selection belongs on validation or cross-validation folds.
- Feature names and encodings should remain interpretable enough for operational review.

## Week 3 — payoff-optimal thresholds, trees, and ensembles

**Source:** `week 3.pdf`; reinforced by `QRM_Week3_Reviewer.pdf`.

### Role in the sequence

Week 3 completes the move from prediction to decision and then broadens the model family. It derives an economically motivated credit threshold, explains decision trees, and introduces bagging, random forests, and boosting.

### Core concepts

For two actions and two states, choose action `a₁` when its conditional expected payoff exceeds action `a₀`. If `p` is the adverse-event probability, the threshold is derived from the four payoffs; it is not a classification convention.

Trees recursively select splits that improve node purity, commonly using entropy or information gain. Unrestricted trees overfit. Depth, minimum leaf size, pruning, and validation are regularization choices.

Bootstrap aggregation reduces variance by averaging unstable learners. Random forests decorrelate trees through feature subsampling. AdaBoost increases emphasis on previously misclassified observations and can improve fit while becoming sensitive to noise.

### Workshop translation

The workshop should compare logistic regression and a constrained tree on the same split, then apply the same payoff table to both. Ensembles belong in optional depth unless they materially improve the business decision without destroying explainability.

### Guardrails

- Validate payoff on the target population, not only model metrics.
- Report whether probabilities are calibrated before applying probability-based decision rules.
- A feature-importance chart is not a causal explanation.

## Week 4 — derivatives, no-arbitrage, and exposure hedging

**Source:** `week 4.pdf`.

### Role in the sequence

Week 4 introduces contractual payoffs and hedging. It covers forwards, futures, options, payoff diagrams, no-arbitrage pricing, Black–Scholes–Merton intuition, volatility, and delta.

### Core concepts

- A forward locks a future transaction price and offsets a matched exposure; its economic value depends on notional, maturity, and basis match.
- No-arbitrage links forward prices to spot prices, financing, carry, and cash flows.
- Option payoff is nonlinear. Delta measures local price sensitivity and changes with state and time.
- A hedge transforms a distribution; it normally exchanges some upside for reduced exposure and has cost, basis, counterparty, and rollover risks.

### Workshop translation

Primary examples should be an FX forward for imported inventory or forecast foreign-currency receipts, a commodity hedge for procurement, or an interest-rate hedge tied to financing. Options can remain an appendix example of nonlinear protection.

### Guardrails

- Never recommend a hedge without identifying the underlying exposure.
- Match units, maturity, direction, and hedge ratio.
- Report hedge cost and residual risk; do not call hedging free risk removal.

## Week 5 prelecture and Week 5 — delta hedging and dynamic volatility

**Sources:** `week 5 prelecture.pdf` and `week 5.pdf`.

### Role in the sequence

These related decks deepen option sensitivity and introduce volatility as a time-varying process. They move from static historical variance to EWMA and ARCH/GARCH models.

### Core concepts

- Delta hedging is local and requires rebalancing; gamma and other Greeks describe how sensitivities change.
- EWMA applies geometrically declining weights to past squared returns, allowing recent shocks to matter more.
- A GARCH(1,1) conditional variance can be written as
  `σ²_t = ω + αε²_{t-1} + βσ²_{t-1}`.
- Persistence is governed by `α + β`; parameter restrictions are needed for a valid variance process.
- Maximum likelihood estimates parameters, while variance targeting can reduce dimensionality or stabilize estimation.

### Workshop translation

Use dynamic volatility only as optional depth for changing input-cost, FX, or demand uncertainty. A simpler scenario model is preferable when the enterprise series is short or irregular.

### Guardrails

- Do not fit market-frequency volatility machinery to sparse business data without justification.
- Check residual diagnostics and parameter stability.
- Keep the decision horizon consistent with the volatility horizon.

## Week 7 prelecture — nonlinear models, neural networks, and unstructured risk information

**Source:** `week 7 prelecture.pdf`.

### Role in the sequence

Week 7 connects nonlinear approximation to neural networks and then expands the risk-information set to text and large language models.

### Core concepts

- A neural network composes affine transformations and nonlinear activations. Training minimizes a specified loss over parameters.
- Universal approximation is an expressiveness result, not a guarantee of learnability, data sufficiency, calibration, or out-of-sample accuracy.
- Architecture, regularization, validation, and optimization determine practical performance.
- Embeddings represent semantic relationships numerically and can support clustering, retrieval, or summarization of unstructured risk information.

### Workshop translation

Use a small neural network only after establishing a transparent baseline. For LLMs, teach extraction and summarization with source traceability, structured outputs, human review, and explicit limits on autonomy.

### Guardrails

- Do not equate model complexity with decision quality.
- Validate generated or extracted facts against the source.
- Keep proprietary data, prompts, and external side effects within approved controls.

## Week 9 — modern portfolio theory and diversification

**Source:** `week 9 (1).pdf`.

### Role in the sequence

Week 9 is the conceptual foundation for Practical 4. It frames allocation as decision-making under uncertainty and develops expected return, variance, covariance, diversification, dominance, the global minimum-variance portfolio, the efficient frontier, the tangency portfolio, and CAPM.

### Core concepts

For weights `w`, expected return and variance are:

- `E[R_p] = wᵀμ`
- `Var(R_p) = wᵀΣw`

Covariance creates diversification: combination risk is not the weighted average of individual risks. A portfolio is dominated if another feasible portfolio offers at least as much expected return with no more risk, or less risk with no lower expected return.

The global minimum-variance portfolio minimizes `wᵀΣw` subject to the budget constraint. The efficient frontier retains non-dominated combinations. With a risk-free opportunity and shared assumptions, the tangency portfolio maximizes the risk-adjusted slope.

### Enterprise translation

Replace security returns with comparable economic outcomes for inventory, capex, bank reinvestment, and approved alternatives. Common scenario drivers—demand, margin, utilization, cost inflation, FX, rates, and project delay—create covariance.

### Guardrails

- Align horizons, units, and definitions of return before optimization.
- Do not treat indivisible capex as continuously tradable; use binary variables where needed.
- CAPM is background theory, not the default expected-return model for enterprise projects.

## Week 10 — construction, estimation error, and realized performance

**Source:** `week 10 (2).pdf`; implemented in part by `q3_solution.ipynb`.

### Role in the sequence

Week 10 converts Week 9 theory into construction and exposes the danger of plug-in optimization. It provides matrix solutions for GMV and tangency portfolios, two-fund separation, historical parameter estimation, and the distinction between estimated, true, and realized frontiers.

### Core concepts

- For an invertible covariance matrix, the unconstrained GMV weights are proportional to `Σ⁻¹1` and normalized to sum to one.
- Tangency weights are proportional to `Σ⁻¹(μ-r_f1)` under the standard assumptions.
- Estimated means and covariances are noisy. Matrix inversion amplifies error and can create extreme weights.
- The in-sample frontier is an optimization result conditional on estimates; it is not evidence of future performance.
- More opportunities and more parameters can worsen out-of-sample results through the curse of dimensionality.

### Workshop translation

Practical 4 must show a training/estimation period and an untouched holdout or stress set. Compare equal allocation, management baseline, unconstrained optimization, and constrained/robust optimization.

### Guardrails

- Never select a model using the final evaluation period.
- Report realized outcomes and allocation turnover, not only the estimated frontier.
- Treat singular or ill-conditioned covariance matrices as a model warning, not a numerical inconvenience.

## Week 11 — robust allocation, VaR, and expected shortfall

**Source:** `week 11 (1).pdf`.

### Role in the sequence

Week 11 addresses unstable estimates and introduces downside-risk measures. Structural covariance assumptions, shrinkage, weight bounds, and structured expected returns are presented as practical ways to control sample risk.

### Core concepts

- Shrinkage combines a noisy estimate with a structured target; the strength controls the bias–variance tradeoff.
- No-shorting and allocation caps are not merely operational rules; they regularize the solution.
- Value at Risk at confidence `α` is a loss quantile. It does not describe how severe losses are beyond that threshold.
- Expected shortfall is the conditional average loss in the tail beyond VaR and better captures tail severity.
- A coherent risk measure should support diversification through subadditivity; VaR can fail this property for some distributions.
- Historical simulation preserves the empirical distribution but is limited by sample size, stationarity, and unobserved scenarios.

### Workshop translation

Use structural scenarios, covariance shrinkage, category limits, minimum cash, and concentration controls. Expected shortfall is the preferred downside constraint when outcomes are asymmetric or catastrophic.

### Guardrails

- State loss sign conventions and confidence levels.
- Report the number of tail observations supporting an empirical ES estimate.
- Do not compare VaR or ES figures with different horizons or confidence levels without conversion and explanation.

## Week 12 — recency weighting, EVT, and integrated risk management

**Source:** `week 12.pdf`.

### Role in the sequence

Week 12 extends historical simulation, compares normal and heavy-tail assumptions, introduces extreme-value theory, and integrates the course into four risk-management clusters: prediction, hedging, diversification, and safety cushions/risk measures.

### Core concepts

- Recency weighting gives more importance to recent observations but introduces a decay assumption and reduces effective sample size.
- Normal approximation is simple but can understate heavy-tailed loss probabilities.
- Peaks-over-threshold EVT models sufficiently extreme excess losses with a generalized Pareto distribution.
- Threshold choice trades bias against variance: too low violates tail approximation; too high leaves too little data.
- Risk constraints translate tolerance into an allocation rule; a cash or capital cushion protects the organization against model failure and extreme outcomes.

### Workshop translation

Stress inventory write-downs, demand shocks, project delays, rate changes, and cost overruns. Use EVT only as optional advanced depth when enough tail data exist. The core model should use transparent scenario ES plus a liquidity reserve.

### Guardrails

- Treat scenario probabilities and tail thresholds as contestable assumptions.
- Combine statistical tail analysis with business stress scenarios that may not exist in historical data.
- Preserve contingency capital rather than optimizing every dollar into risky uses.

## Cross-lecture synthesis for Practical 4

The lecture sequence implies the following required workflow:

1. Define the capital decision, horizon, alternatives, and action constraints.
2. Estimate uncertain outcomes without using future information.
3. Establish a simple baseline and an explicit payoff/value definition.
4. Model common scenario drivers and dependence across alternatives.
5. Construct a feasible allocation set and identify dominance.
6. Optimize expected value with variance or scenario downside constraints.
7. Apply shrinkage, bounds, liquidity floors, and concentration limits.
8. Evaluate on holdout periods and adverse scenarios.
9. Report VaR and expected shortfall with their assumptions and horizons.
10. Evaluate only exposure-matched hedges and include cost and residual risk.
11. Show sensitivity to estimates, risk aversion, budget, and constraints.
12. Present the recommendation as decision support with solver status and limitations.

## Minimum equations and checks to preserve

| Item | Required representation | Required check |
|---|---|---|
| Expected outcome | `μᵀw` | Common horizon and units |
| Variance | `wᵀΣw` | Symmetric, plausible, positive-semidefinite covariance |
| Budget | `1ᵀw ≤ 1` | Remaining amount is an explicit reserve |
| Concentration | bounds or HHI/effective count | Business justification for caps |
| VaR | loss quantile at `(α,h)` | State confidence and horizon |
| Expected shortfall | mean loss beyond VaR | Sufficient scenarios/tail observations |
| Holdout result | realized/scenario value and risk | No tuning on holdout |
| Hedge | exposure minus hedge payoff and cost | Notional, maturity, basis, residual exposure |

## Content placement

- **Core:** Weeks 1–3 decision pipeline; Weeks 9–12 allocation, estimation error, robustness, and downside risk.
- **Applied optional:** FX/commodity/rate forwards and dynamic volatility from Weeks 4–5.
- **Appendix:** option pricing, Greeks, detailed GARCH estimation, CAPM derivations, and EVT fitting.
- **Day 1 bridge:** Week 7 neural networks and LLM-based handling of unstructured risk information.

## Known limitations and unresolved inputs

The lectures largely use financial-market data with repeated returns and liquid opportunities. Enterprise inventory and capex decisions have indivisibility, stale valuations, long horizons, operational dependencies, and sparse outcome histories. The workshop must therefore use scenario modeling, mixed-integer constraints where appropriate, and sensitivity analysis rather than pretending that every capital use behaves like a traded asset.

The final application still requires the company's capital budget, planning horizon, inventory and capex candidates, liquidity policy, approved bank alternatives, operational constraints, historical-data availability, and risk tolerance.
