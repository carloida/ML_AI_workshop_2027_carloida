# Quantitative Risk Management Source Analysis

Status: **Authoritative for the portfolio, hedging, and quantitative-risk workstream**

Source location: `C:\Users\Carlo\Desktop\QUANTRISK`

Review date: 2026-12-10

Detailed references: [complete lecture analysis](complete_lecture_analysis.md) and [supporting-materials analysis](supporting_materials_analysis.md).

## Authority and interpretation

The user has designated the QUANTRISK lectures as the source of truth for the portfolio component. The workshop topics remain unchanged, but stock options must not be presented as the primary investment vehicle. The source methodology is therefore preserved while the decision universe is broadened from traded securities to enterprise uses of capital.

Authority order within the source set:

1. Weekly lecture slides and syllabus establish the concepts, terminology, and intended methodology.
2. Assignments and reviewers clarify or reinforce the lecture logic.
3. Lecture and assignment notebooks provide implementation patterns.
4. Saved portfolio artifacts are examples of prior implementation, not independent methodological authority.

The original files remain at the source location. They have not been copied into this repository because licensing, confidentiality, and distribution permissions have not been established.

## Corpus reviewed

The review covered 18 PDFs totaling 584 pages, four notebooks, the available datasets, and the saved portfolio artifacts.

| Source group | Main content | Workshop use |
|---|---|---|
| Weeks 1–3 | Risk definition; credit decisions; logistic regression; MLE; feature engineering; regularization; train/validation/test; ROC/AUC; payoff-optimal thresholds; decision trees and ensembles | Day 1 ML foundations and the bridge from prediction to business decision |
| Weeks 4–5 | Forwards, futures, options, no-arbitrage, delta hedging, Greeks, volatility, EWMA, ARCH/GARCH | Targeted enterprise hedging and dynamic risk estimation; options remain optional depth |
| Week 7 | Neural networks, complex risk relationships, volatility surfaces, embeddings, unstructured information | Day 1 neural-network and LLM foundations |
| Week 9 | Decision-making under uncertainty; expected return; variance; covariance; diversification; GMV; efficient frontier; tangency portfolio; CAPM | Core mathematical foundation for capital allocation |
| Week 10 | Closed-form and numerical portfolio construction; historical estimation; estimated, true, and realized frontiers; curse of dimensionality/non-stationarity/correlation | Out-of-sample validation and warnings against naive plug-in optimization |
| Week 11 | Robust covariance and expected-return estimation; structural assumptions; shrinkage; weight constraints; VaR; expected shortfall; coherent risk measures; historical simulation | Robust enterprise allocation, risk limits, and safety-buffer design |
| Week 12 | Recency weighting; normal approximation; EVT; portfolio risk constraints; integrated four-cluster risk framework | Tail-risk scenarios, risk-constrained allocation, and integrative workshop narrative |
| Assignments and reviewers | Worked exercises and explanatory reinforcement | Instructor preparation and optional participant reference |
| Notebooks | Logistic regression and payoff thresholding; EWMA/GARCH; GMV/tangency/frontier implementation | Reusable coding patterns after validation and simplification |
| Portfolio artifacts | A regularized 43-industry allocation with concentration metrics and dashboard guidance | Interface and validation ideas only; not the workshop's target asset universe |

## Source-of-truth principles

The workshop must preserve the following lecture principles.

1. **Risk management is decision-making under uncertainty.** Prediction is useful only when connected to an action, payoff, constraint, or tolerance.
2. **Prediction and prescription are separate.** Estimate uncertain inputs first, then optimize a decision using those estimates and business economics.
3. **Model risk and sample risk trade off.** Rich models reduce structural simplification but can amplify estimation error; simple models may be stable but omit relevant phenomena.
4. **Out-of-sample performance is the standard.** An estimated frontier can appear superior in-sample while the realized frontier deteriorates on unseen data.
5. **Diversification depends on covariance, not merely the number of choices.** The risk of a combination is not a weighted average of standalone risks.
6. **Expected returns are difficult to estimate.** Optimization is especially sensitive to noisy return estimates and may generate extreme or unstable allocations.
7. **Robustness is part of the model.** Structural covariance models, shrinkage, regularization, no-shorting, and allocation bounds are legitimate methods for controlling estimation error.
8. **Risk has multiple valid perspectives.** It can be uncertainty/dispersion, sensitivity to a factor, systematic beta, or severity of extreme loss.
9. **VaR and expected shortfall answer different questions.** Expected shortfall is preferred for understanding losses beyond the quantile and respects diversification more consistently.
10. **Tail behavior matters.** Normal approximations can understate heavy-tailed losses; historical simulation and EVT have different data and model tradeoffs.
11. **Hedging targets a specific exposure.** Hedging can reduce systematic-factor sensitivity but normally gives up related upside; it is not free risk removal.
12. **A safety cushion is a decision constraint.** Capital or liquidity buffers protect against catastrophic outcomes and can be modeled as maximum-risk, minimum-liquidity, or reserve constraints.

## Required workshop reframing

### From securities portfolio to enterprise capital allocation

The primary Day 2 problem becomes:

> Given a finite capital budget, how should the enterprise allocate funds among inventory, capital expenditure, liquid bank reinvestment, and other approved opportunities while balancing expected economic return, liquidity, covariance of outcomes, and downside risk?

The term **portfolio** remains mathematically valid: it means a collection of capital commitments, not necessarily a collection of stocks.

Primary allocation categories:

| Capital use | Return representation | Principal risks | Typical constraints |
|---|---|---|---|
| Inventory purchase | Contribution margin, sell-through, turnover, working-capital release | Demand shortfall, obsolescence, spoilage, FX and commodity cost, storage | Demand, warehouse capacity, service level, minimum order quantity, shelf life |
| Capital expenditure | Scenario NPV, IRR, cash-flow uplift, cost savings, terminal value | Construction delay, utilization, cost overrun, technology failure, demand | Binary/project selection, precedence, annual capex ceiling, staffing, commissioning time |
| Bank or liquid reinvestment | Deposit or treasury yield after tax and fees | Interest-rate, inflation, counterparty, reinvestment risk | Minimum liquidity, maturity ladder, bank concentration, withdrawal needs |
| Approved financial investments | Total return or cash yield | Market, credit, liquidity, concentration | Policy limits, no shorting, concentration caps |
| Risk hedge | Reduction in scenario losses or factor sensitivity, net of hedge cost | Basis, counterparty, rollover, over-hedging | Exposure-linked notional limits, maturity match, approved instruments |

Stock options may appear only as an optional illustration of nonlinear payoff and sensitivity. They are not the principal asset class, case study, dashboard focus, or recommended investment vehicle.

### Mathematical translation

Let `B` be available capital, `x_i` the amount committed to opportunity `i`, and `w_i = x_i / B` its capital weight. Under a common decision horizon:

- Expected portfolio return: `E[R_p] = w^T μ`
- Portfolio variance: `Var(R_p) = w^T Σw`
- Budget: `1^T w = 1`, or `Σx_i ≤ B` when unallocated reserve is permitted
- Long-only/business feasibility: `w_i ≥ 0`, plus category-specific bounds

Suitable formulations include:

1. Minimize variance subject to a target expected return, liquidity floor, and business constraints.
2. Maximize expected return subject to a variance, VaR, or expected-shortfall limit.
3. Maximize `μ^T w - λw^TΣw` for a transparent risk-aversion parameter.
4. Maximize expected scenario NPV subject to an expected-shortfall constraint.
5. Use mixed-integer optimization when capex projects, production lines, or inventory lots are indivisible.

The efficient frontier is retained as a teaching visualization, but its axes should be described as **expected economic value** and **uncertainty/downside exposure**. Variance-based frontiers are appropriate only when outcomes and horizons are comparable; scenario-based expected shortfall is often more defensible for lumpy capex and inventory losses.

### Covariance and scenario design

Capital alternatives may share risk drivers even when they are not traded assets. The model should explicitly connect outcomes to scenarios such as:

- Demand growth or contraction
- Product-price and margin changes
- Supplier prices and commodity costs
- Foreign-exchange movements
- Interest-rate changes
- Project delays and cost overruns
- Capacity utilization
- Inflation and working-capital cycles

Covariance can be estimated from repeated historical outcomes where credible data exist. When data are sparse, the workshop must prefer transparent scenarios, structured covariance assumptions, shrinkage, and sensitivity analysis over false precision.

## Revised Day 2 teaching architecture

| Sequence | Core idea | Source-truth concept | Enterprise translation |
|---|---|---|---|
| 1 | Decision-making under uncertainty | Predict parameters, identify feasible opportunities, choose the decision | Define capital uses, uncertain cash flows, constraints, and risk appetite |
| 2 | Return and risk of combinations | Expected return, variance, covariance | Combine inventory, capex, and liquid reinvestment outcomes |
| 3 | Diversification and efficient sets | GMV, efficient frontier, dominance | Show why capital spread across differently exposed projects can improve resilience |
| 4 | Estimation error | Estimated versus realized frontier | Separate model development and validation periods; use scenario holdouts |
| 5 | Robust allocation | Shrinkage, structural assumptions, weight bounds | Stabilize sparse enterprise estimates and prevent implausible allocations |
| 6 | Downside and catastrophic risk | VaR, ES, coherence, EVT | Quantify and constrain severe cash-flow or NPV loss |
| 7 | Hedging | Sensitivity and exposure reduction | Hedge FX, commodity, or interest-rate exposure tied to operations |
| 8 | Safety cushion | Risk constraints and regulatory-capital analogy | Preserve minimum cash/liquidity and contingency reserves |

## Revised Practical Application 4

Working title: **Enterprise Capital Allocation and Risk Hedging**

### Decision question

Allocate a fixed pool of retained earnings among inventory purchases, candidate capital projects, and bank/liquid reinvestment while protecting liquidity and limiting downside risk. Then evaluate whether specific operational exposures should be hedged.

### Minimum viable data model

- Available capital and planning horizon
- Inventory opportunities with unit cost, volume bounds, margin, sell-through scenarios, and holding/obsolescence cost
- Capex projects with initial cost, scenario cash flows, timing, dependencies, and capacity effects
- Bank or liquid alternatives with rate, maturity, withdrawal rules, and counterparty limits
- Common economic scenarios and probabilities
- FX, commodity, and interest-rate exposures where applicable
- Liquidity floor, risk limit, concentration limit, and management preferences

### Participant workflow

1. Define decision variables, outcomes, constraints, and scenario assumptions.
2. Build a manual or equal-allocation baseline.
3. Estimate expected value, covariance, and downside losses.
4. Construct a feasible risk-return opportunity set.
5. Solve a baseline allocation model.
6. Add business constraints and a cash-reserve requirement.
7. Apply shrinkage or structured assumptions and compare stability.
8. Evaluate on holdout scenarios or rolling historical periods without look-ahead bias.
9. Add a VaR or expected-shortfall risk limit.
10. Test a targeted FX, commodity, or rate hedge and account for hedge cost.
11. Compare recommended, manual, and stress allocations.
12. Explain the final decision in business terms and document limitations.

### Dashboard requirements

- Capital allocation by category and opportunity
- Expected economic value and expected cash flow
- Liquidity profile and reserve compliance
- Scenario contribution and common risk drivers
- Covariance/correlation heatmap where meaningful
- Risk-return or value-risk frontier
- VaR and expected shortfall
- Concentration and effective number of allocations
- Constraint utilization and solver status
- Baseline versus optimized versus stress allocation
- Hedged versus unhedged outcomes and hedge cost
- Sensitivity to demand, cost, rates, risk tolerance, and capital budget

### Instruments and examples

Primary examples should use:

- FX forward for forecast foreign-currency revenue or purchases
- Commodity forward/futures where procurement exposure is material
- Fixed/floating rate comparison or approved rate hedge where relevant
- Operational hedges such as supplier diversification or staged procurement

Options and Greeks remain appendix material unless a specific enterprise exposure makes optionality necessary.

## Reusable implementation evidence

The `q3_solution.ipynb` notebook contains useful functions for empirical means/covariances, tangency and GMV portfolios, no-shorting optimization, performance evaluation, and in-sample/out-of-sample frontiers. These should be refactored into generic allocation utilities rather than copied unchanged.

The saved 43-industry portfolio artifact demonstrates useful dashboard controls, concentration metrics, regularization, caps, and rolling validation. It is not suitable as the final workshop dataset because its asset universe and language are financial-market specific. One artifact metadata field also states that shorting is allowed even though the reported selected weights are effectively nonnegative; the workshop implementation must derive metadata from enforced constraints and test this consistency.

The EWMA/GARCH notebook is reusable for a supplementary dynamic-risk demonstration. It should not become a prerequisite for the core capital-allocation lab.

## Methodological guardrails

- Use a common time horizon and consistent units before comparing alternatives.
- Distinguish accounting profit, cash flow, NPV, IRR, and return on invested capital.
- Do not treat illiquid capex as if it were continuously tradable.
- Do not assume normally distributed outcomes without checking tail implications.
- Never fit or select parameters using the final evaluation period.
- Show both estimated and realized/holdout results.
- Report feasibility, solver status, active constraints, and sensitivity.
- Use long-only allocations unless borrowing, shorting, or disposal is explicitly meaningful and authorized.
- Treat scenario probabilities and cash-flow estimates as assumptions subject to challenge.
- Preserve a manual baseline so optimization adds demonstrable value.

## Inputs still required

To build the practical, obtain:

1. The workshop company's industry and the intended capital-allocation decision context.
2. Candidate inventory classes or SKUs and their operational constraints.
3. Candidate capex projects and whether project selection is divisible or binary.
4. Approved bank/deposit/treasury alternatives and liquidity requirements.
5. Capital budget, planning horizon, minimum cash reserve, and risk tolerance.
6. Relevant FX, commodity, and interest-rate exposures.
7. Historical data availability and approved sanitization rules.
8. Whether management prefers variance, expected shortfall, scenario loss, or another risk limit.
