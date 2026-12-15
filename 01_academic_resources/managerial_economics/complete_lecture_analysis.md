# Complete Managerial Economics Lecture Analysis

Status: **Detailed project reference; authoritative interpretation of the BT5101 lecture sequence**

Source directory: `C:\Users\Carlo\Desktop\BT5101_managerial_econ`

Reviewed: 2026-12-15

## Purpose and authority

This file records a complete lecture-by-lecture analysis of BT5101 for use in workshop design, computations, demonstrations, and validation. It complements the shorter [source analysis](source_analysis.md), which remains the operational computation policy.

The lecture sequence is authoritative for demand, cost, causal identification, pricing, willingness to pay, surplus, nonlinear pricing, and sequential experimentation. WTA and ZOPA are transparent extensions of the lecture surplus framework: they must be transaction-matched and must not be presented as terms explicitly taught in the decks when they were not.

## Sequence at a glance

| Block | Decision capability | Workshop destination |
|---|---|---|
| L1 | Select the right analytical question | Frame prediction, causality, and optimization correctly |
| L2 | Represent demand, cost, surplus, and market power | Demand/WTP and profit foundation |
| L3–L6 | Identify causal effects | Endogeneity diagnostics, RCT, IV, and DID |
| L7–L9 | Turn demand and WTP into pricing/menu decisions | Practical 5A and 5B |
| L10 | Learn prices or offers sequentially | Optional adaptive experimentation |

## Canonical distinction: endogeneity and causality

Endogeneity is related to causality but is not a synonym for it.

- **Causality** is the target claim: what would change in an outcome if the decision variable were changed while relevant alternatives were held appropriately fixed?
- **Endogeneity** is a statistical condition in which a regressor is correlated with the unobserved determinants of the outcome. It threatens causal interpretation of an observational coefficient.
- **Identification** is the argument or design that connects observable variation to the causal quantity of interest.

In pricing, price is often endogenous because managers change prices in response to unobserved demand, capacity, promotions, quality, or competition. A regression may predict quantity well and still fail to identify the causal effect of price.

## L1 — managerial economics and the analytics decision

**Sources:** `L1.pdf`; duplicate/variant `DBA5101_L1.pdf`; slide-source variant `L1. Introduction.pptx`.

### Role in the sequence

L1 frames managerial economics as disciplined decision-making and distinguishes prediction, causal inference, and optimization. It uses bias examples to show why observed patterns can be misleading and previews price discrimination and multi-armed bandits.

### Core concepts

- Descriptive analysis summarizes what occurred.
- Prediction estimates an outcome for a new observation under similar data-generating conditions.
- Causal inference asks what would happen under an intervention.
- Optimization chooses an action given objectives, estimates, and constraints.
- Correlation can arise from confounding, selection, survivorship, reverse direction, or common trends.
- Identification strategies previewed include randomized experiments, regression discontinuity, difference-in-differences, and instrumental variables.

### Workshop translation

Every practical should open with a decision card: decision owner, action, outcome, horizon, constraints, data available at decision time, and whether the desired statement is predictive or causal.

### Guardrails

- Do not turn a predictive model into a policy recommendation without a decision objective.
- Do not label an association causal because controls were added.
- State the population and support over which the result is credible.

## L2 — demand, cost, market structure, and surplus

**Source:** `L2.pdf`; computation examples in `Lecture 2.ipynb`.

### Role in the sequence

L2 supplies the economic objects used in all later pricing and negotiation work: direct and inverse demand, cost, supply, marginal revenue, marginal cost, consumer surplus, producer surplus, and deadweight loss.

### Core concepts and equations

Use direct demand `Q = D(P,X)` when quantity is the modeled response and inverse demand `P = P(Q,X)` when willingness to pay at the margin is needed.

For linear inverse demand `P(Q) = A - BQ`, `B > 0`:

- Revenue: `TR(Q) = AQ - BQ²`
- Marginal revenue: `MR(Q) = A - 2BQ`
- Profit: `π(Q) = P(Q)Q - C(Q)`
- Interior optimum: `MR(Q*) = MC(Q*)`

The inverse demand curve represents marginal willingness to pay under the model. Consumer surplus is the area between inverse demand and price over purchased units. Producer surplus is the area between price and marginal cost/supply; profit further accounts for fixed costs.

### Workshop translation

The demand-curve computation must preserve model direction. If the model estimates `Q` from `P`, invert only when the function is monotone and the inversion is economically meaningful. Use numerical integration for nonlinear curves and compare optimized profit with observed and simple-rule baselines.

### Guardrails

- Aggregate inverse demand does not reveal an identified individual's WTP.
- Average cost and marginal cost are different objects.
- The first-order condition is a candidate; check capacity, discrete quantities, feasible prices, and boundaries.

## L3 — regression, controls, inference, and omitted-variable bias

**Source:** `L3.pdf`; computation examples in `Lecture 3.ipynb`.

### Role in the sequence

L3 introduces the conditional expectation function and OLS, then develops assumptions, inference, controls, multicollinearity, and endogeneity through omitted variables.

### Core concepts

For `Y = β₀ + β₁X + γᵀW + u`, OLS chooses coefficients that minimize squared residuals. A conditional association becomes a causal effect only when `E[u|X,W]=0` is credible for the target intervention.

Controls should block confounding paths, not mechanically maximize fit. A mediator lies on the causal path and changes the estimand when controlled. A collider can create bias when conditioned upon. High collinearity inflates uncertainty and makes coefficients unstable; VIF is a diagnostic, not a causal test.

Statistical significance is not effect size, practical value, model adequacy, or causal validity. Confidence intervals quantify sampling uncertainty conditional on the model and design.

### Workshop translation

Demand-model outputs must include the coefficient or elasticity, uncertainty, data support, and an explicit label: descriptive, predictive, or causal. A causal label requires a defensible identification design.

### Guardrails

- Do not use post-treatment variables as ordinary controls.
- Check functional form, residual patterns, influential observations, and clustered or heteroskedastic errors where applicable.
- A high `R²` does not repair endogeneity.

## L4 — endogeneity, instruments, and 2SLS

**Source:** `L4.pdf`; computation examples in `Lecture 4.ipynb`.

### Role in the sequence

L4 treats omitted variables, measurement error, and simultaneity as sources of endogeneity. A supply-and-demand example shows why observed price–quantity pairs do not trace a single demand curve. Instrumental variables and two-stage least squares provide one identification strategy.

### Core concepts and equations

An instrument `Z` must satisfy:

1. **Relevance:** it changes the endogenous regressor after controls, `Cov(Z,X|W) ≠ 0`.
2. **Exclusion/exogeneity:** it affects the outcome only through the endogenous regressor and is not correlated with the structural error.

First stage:

`X = π₀ + π₁Z + δᵀW + v`

Second stage conceptually uses the variation in `X` predicted by `Z`:

`Y = β₀ + β₁X̂ + γᵀW + e`

Weak instruments create biased, imprecise, and unreliable IV estimates. First-stage strength, Hausman-style endogeneity tests, and overidentification tests can inform diagnosis, but cannot prove the exclusion restriction.

### Workshop translation

For causal demand, candidate instruments need a business narrative: for example, supply-side cost variation that changes price but does not directly shift demand after appropriate controls. The dashboard should show first-stage evidence and a written exclusion argument.

### Guardrails

- Do not use fitted values in a naive second-stage OLS and report ordinary OLS standard errors; use a proper IV estimator.
- A strong first stage is necessary, not sufficient.
- Interpret IV for the variation and population induced by the instrument; do not automatically generalize globally.

## L5 — randomized experiments and potential outcomes

**Source:** `L5.pdf`.

### Role in the sequence

L5 introduces potential outcomes, treatment effects, selection bias, randomization, SUTVA, statistical uncertainty, sample size, and experiment workflow.

### Core concepts

Each unit has potential outcomes `Y(1)` and `Y(0)`, but only one is observed. The individual treatment effect is unobservable. The average treatment effect is `E[Y(1)-Y(0)]`; ATT and ATU condition on treatment status.

Random assignment makes treatment independent of potential outcomes in expectation, allowing differences in group means to estimate a causal effect. SUTVA requires a well-defined treatment and no relevant interference across units.

### Workshop translation

A randomized price, offer, or message test is the cleanest way to learn causal response when operationally and ethically feasible. Predefine the unit, treatment variants, primary outcome, sample-size logic, stopping rule, and segment analysis.

### Guardrails

- Check randomization integrity, attrition, noncompliance, and spillovers.
- Avoid repeated peeking or unplanned subgroup searches without correction.
- Translate the estimated effect into profit or surplus before recommending a rollout.

## L6 — difference-in-differences

**Sources:** `L6_DID.pdf`; applied illustrations `L6_Example1.pdf` and `L6_Example2.pdf`.

### Role in the sequence

L6 develops difference-in-differences for policy or rollout changes affecting a treatment group but not a comparison group. It emphasizes fixed differences, common shocks, and the parallel-trends assumption.

### Core concepts and equations

The two-period DID estimand is:

`(Ȳ_treat,post - Ȳ_treat,pre) - (Ȳ_control,post - Ȳ_control,pre)`.

In a simple regression, the coefficient on `Treat × Post` is the DID effect. Unit and time fixed effects generalize the design to panels.

The key identifying assumption is that, absent treatment, treated and control outcomes would have followed parallel trends. Pre-period graphs and event-study coefficients are diagnostics, not proof. Anticipation, concurrent shocks, changing composition, spillovers, and treatment timing can invalidate the design.

### Workshop translation

Use DID only when there is a credible untreated comparison and sufficient pre-period data. A staged pricing, store policy, or logistics rollout can be illustrative if treatment timing and exposure are clearly defined.

### Guardrails

- Do not equate similar pre-period levels with parallel trends.
- Use appropriate clustered uncertainty for grouped or panel treatment.
- With staggered timing and heterogeneous effects, avoid relying mechanically on a single two-way fixed-effects coefficient.

## L7 — uniform pricing and third-degree price discrimination

**Source:** `L7.pdf`; computation examples in `Lecture 7.ipynb`.

### Role in the sequence

L7 turns estimated demand into a pricing decision and compares uniform pricing with segment-specific prices. It develops marginal-revenue logic, elasticity, market aggregation, segmentation, and welfare effects.

### Core concepts

With a common marginal cost, optimize each legally and operationally separable segment where its marginal revenue equals marginal cost. The lecture's inverse-elasticity condition is:

`P_i(1 - 1/ε_i) = MC`,

where `ε_i` is the positive magnitude of own-price elasticity. Less elastic segments support a larger markup, all else equal.

Third-degree price discrimination requires identifiable segments and limits on resale or arbitrage. It can increase or decrease total welfare; opening a previously unserved segment can expand output while other transfers affect surplus distribution.

### Workshop translation

Practical 5A should estimate segment demand only where sample size, support, legal policy, and operational separability are adequate. Compare one-price and segment-price profit, volume, consumer surplus, and risk.

### Guardrails

- Segmentation must be legal, ethical, explainable, and implementable.
- Do not optimize prices far outside observed support without labeling extrapolation.
- Elasticity is local to price, quantity, segment, horizon, and controls.

## L8 — first-degree and nonlinear pricing

**Source:** `L8.pdf`.

### Role in the sequence

L8 introduces first-degree price discrimination, two-part tariffs, block pricing, second-degree self-selection, participation, incentive compatibility, and welfare.

### Core concepts

Perfect first-degree discrimination extracts each unit's WTP in the stylized model and can produce the efficient quantity while transferring surplus to the seller. In practice, exact WTP is rarely observable and such pricing raises severe feasibility, fairness, and policy concerns.

A two-part tariff combines an access fee with a per-unit price. Nonlinear menus allow customers to self-select when types are unobserved. A valid menu must satisfy:

- **Participation:** each served type weakly prefers its selected offer to its outside option.
- **Incentive compatibility:** each type weakly prefers its intended offer to the other offers.

### Workshop translation

Use subscription, service-level, or quantity-bundle examples. Show that menu design is constrained optimization, not simply charging every customer their predicted maximum.

### Guardrails

- Treat WTP predictions as uncertain and potentially sensitive personal inferences.
- Include implementation cost, churn, fairness, and arbitrage.
- A higher extracted surplus is not automatically a better enterprise policy.

## L9 — formal second-degree screening and willingness functions

**Source:** `L9.pdf`.

### Role in the sequence

L9 formalizes menu design for low- and high-WTP types. It uses willingness functions, packages, participation constraints, and incentive constraints to derive optimal quantities and transfers.

### Core concepts

For a type `t` with inverse demand `P_t(q)`, gross willingness to pay for quantity `Q` is:

`W_t(Q) = ∫₀^Q P_t(q)dq`.

Net utility from a package `(Q,V)` is `W_t(Q)-V`, where `V` is the total charge. The seller maximizes expected profit subject to participation and incentive constraints. Information asymmetry generally leaves information rent to a high type and may distort the low type's allocation downward.

The serve-one versus serve-both decision depends on type probabilities, WTP functions, and cost. A candidate menu must be checked against all constraints and outside options.

### Workshop translation

This is the most direct lecture foundation for transaction-level WTP and surplus computation. It supports a transparent negotiation extension: the buyer's reservation value is WTP, while the seller's reservation value is WTA derived from relevant economic cost and outside option.

### Guardrails

- Match bundle, quantity, timing, service level, and risk allocation when comparing reservation values.
- Keep gross WTP, payment, buyer surplus, cost, and seller surplus separate.
- Do not report a mathematically feasible menu without checking operational and policy constraints.

## L10 — multi-armed bandits and adaptive decisions

**Source:** `L10.pdf`.

### Role in the sequence

L10 moves from one-time experiments to sequential learning under partial feedback. It covers stochastic bandits, contextual information, regret, explore-first, epsilon-greedy, adaptive exploration, and UCB1.

### Core concepts

Each action or arm has an uncertain reward distribution. The learner observes only the reward of the chosen arm and must balance exploration with exploitation. Regret compares cumulative reward with an oracle that knew the best action.

Explore-first separates learning and exploitation but can waste later information. Epsilon-greedy retains random exploration. UCB methods choose actions using estimated reward plus an uncertainty bonus, directing exploration toward plausibly superior but under-sampled arms.

Contextual bandits condition the action on observable context, raising additional concerns about overlap, drift, fairness, and off-policy evaluation.

### Workshop translation

Bandits are optional advanced content for adaptive offers or pricing after participants understand RCTs. Use bounded, reversible decisions, guardrail metrics, minimum exploration, and human-approved stopping or rollback rules.

### Guardrails

- Reward definition must include margin, churn, fairness, and delayed effects where relevant.
- Non-stationarity can invalidate historical reward estimates.
- Do not deploy autonomous price adaptation without policy controls, logging, and monitoring.

## Authoritative WTP, WTA, surplus, and ZOPA computation

For one clearly specified transaction:

- `WTP_buyer` is the maximum amount the buyer would pay for that exact bundle under the stated conditions.
- `WTA_seller` is the minimum amount the seller would accept after incremental cost, opportunity cost, risk, capacity use, contractual obligations, and outside option.
- A positive ZOPA exists only when `WTP_buyer ≥ WTA_seller`.
- The interval is `[WTA_seller, WTP_buyer]`.
- At negotiated price `P`, buyer surplus is `WTP_buyer - P`, seller surplus is `P - WTA_seller`, and total bilateral surplus is `WTP_buyer - WTA_seller`.

If `WTP_buyer < WTA_seller`, the result is **no positive ZOPA**. Do not force a midpoint or call one side irrational. Change the bundle, timing, risk allocation, cost structure, or outside option and recompute.

For uncertain estimates, report a scenario or distribution of WTP and WTA and the probability `Pr(WTP ≥ WTA)`. A ZOPA midpoint is a bargaining convention, not an economically optimal price unless an explicit bargaining rule justifies it.

## Demand and elasticity computation policy

For direct linear demand `Q = α + βP + γᵀX`, with `β < 0`, the lecture-compatible positive elasticity magnitude is:

`ε = -βP/Q`.

For log-log demand `ln Q = α + β ln P + γᵀX`, the signed elasticity is `β`; report `-β` as the positive magnitude when following the lecture pricing convention.

Always report the operating point, segment, time horizon, controls, and uncertainty. Do not use the same elasticity globally unless the functional form explicitly imposes it.

## Cross-lecture workflow for Practical 5

1. Define the pricing or negotiation decision, unit, bundle, horizon, and feasible action set.
2. Decide whether the question is descriptive, predictive, causal, or optimization-oriented.
3. Audit price, quantity, cost, availability, product, customer, promotion, time, and potential confounders.
4. Specify direct or inverse demand and its functional-form assumptions.
5. Establish a causal identification design before calling the price coefficient causal.
6. Estimate demand and quantify uncertainty and support.
7. Compute elasticity at relevant operating points.
8. Construct revenue, marginal revenue, cost, and marginal cost.
9. Optimize profit subject to price, capacity, inventory, policy, and discreteness constraints.
10. Compute consumer, producer, and total surplus.
11. Define transaction-matched WTP and WTA and determine whether a ZOPA exists.
12. Stress-test parameters, causal assumptions, cost, capacity, and extrapolation.
13. Compare the recommendation with observed policy and a simple baseline.
14. Present limitations and approval requirements.

## Minimum validation checks

| Object | Check |
|---|---|
| Demand curve | Plausible sign, monotonicity over used range, support, uncertainty |
| Causal effect | Explicit estimand and identification argument |
| IV | Relevance, exclusion narrative, correct estimator, first-stage diagnostics |
| DID | Treatment timing, comparison group, pretrends, concurrent shocks, clustered uncertainty |
| Experiment | Randomization, power, attrition, interference, pre-specified outcome |
| Profit optimum | Boundaries, discrete options, capacity, cost definition, extrapolation |
| WTP | Correct individual/segment/aggregate interpretation and exact bundle |
| WTA | Incremental and opportunity cost plus outside option and constraints |
| ZOPA | Same transaction definition; report no-ZOPA cases honestly |
| Bandit | Reward, exploration, safety bounds, drift, rollback and logging |

## Content placement

- **Core:** L1–L4 distinction between prediction and causality; L2 demand/cost/surplus; L7 pricing; WTP/WTA/ZOPA extension.
- **Applied optional:** L5 experiments and L6 DID as alternative identification designs.
- **Advanced appendix:** L8–L9 nonlinear screening and L10 bandits.
- **Instructor reference:** full IV diagnostics, staggered-DID caveats, welfare analysis, and menu-design constraint derivations.

## Known limitations and unresolved inputs

The lecture models are intentionally stylized. Real pricing decisions include inventory availability, competitor response, customer heterogeneity, channel conflict, dynamic demand, fairness, regulation, and repeated relationships. The project still requires an approved business context, data grain, unit-cost definition, feasible price range, segmentation policy, causal variation, and negotiation bundle before final computations can be built.
