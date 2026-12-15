# Managerial Economics Source Analysis

Status: **Authoritative for Practical 5 and the managerial-economics workshop blocks**

Source location: `C:\Users\Carlo\Desktop\BT5101_managerial_econ`

Reviewed: 2026-12-10

Detailed references: [complete lecture analysis](complete_lecture_analysis.md) and [supporting-materials analysis](supporting_materials_analysis.md).

## Authority and review scope

The BT5101 lecture sequence is the source of truth for economic definitions, notation, assumptions, and computations used in demand estimation, pricing, willingness to pay, surplus, and the economic foundation of negotiation. The master brief remains authoritative for workshop scope and deliverables.

The review covered the ten lecture blocks, the Lecture 6 DID deck and examples, four associated lecture notebooks, and the introductory PowerPoint. The directory also contains projects, cases, datasets, homework, and supplementary papers. Those materials were inventoried and may inform exercises, but they do not override the lecture sequence.

Source precedence within this workstream is:

1. Lecture slides (`L1`–`L10`, with `L6_DID` as Lecture 6).
2. Associated lecture notebooks for computational implementation.
3. Lecture examples and cases.
4. Student projects, homework, and supplementary papers as non-authoritative illustrations.

## Lecture map

| Lecture | Primary content | Workshop implication |
|---|---|---|
| L1 | Managerial economics and analytics framing | Begin with the business decision, then select prediction, causal inference, optimization, or experimentation |
| L2 | Microeconomics, inverse demand, cost, monopoly, efficiency, and surplus | Foundation for demand curves, WTP, producer cost, MR = MC, and welfare calculations |
| L3 | Linear regression, inference, assumptions, and endogeneity | A fitted association is not automatically a causal demand response |
| L4 | Instrumental variables, 2SLS, weak-instrument, Hausman, and overidentification tests | Use a credible identification strategy when price is endogenous |
| L5 | Randomized controlled trials | A/B price or offer tests can identify causal response when randomization and experimental assumptions hold |
| L6 | Difference-in-differences | Policy or rollout effects require a defensible control group and parallel-trends reasoning |
| L7 | Linear pricing and third-degree price discrimination | Estimate demand first; optimize uniform or segment prices using MR, MC, and elasticity |
| L8 | First- and second-degree/nonlinear pricing | WTP, two-part tariffs, self-selection, incentive compatibility, and welfare |
| L9 | Second-degree price discrimination | Different WTP types, participation and incentive constraints, and menu design |
| L10 | Multi-armed bandits | Sequential price/offer learning must balance exploration and exploitation |

## Authoritative computation rules

### 1. Demand and inverse demand

Use `Q = D(P, X)` for a direct demand function and `P = P(Q, X)` for inverse demand. For the lecture's linear inverse-demand form:

`P(Q) = A - BQ`, with `B > 0`.

Then:

- total revenue is `TR(Q) = P(Q)Q = AQ - BQ²`;
- marginal revenue is `MR(Q) = dTR/dQ = A - 2BQ`;
- the price intercept `A` is the maximum WTP for the first infinitesimal unit in the continuous representation;
- the inverse-demand value at a quantity is the marginal WTP for that unit.

Market demand is constructed by summing quantities demanded across buyers or segments at each common price, not by averaging their prices. With discrete individual reservation values, quantity demanded at price `p` is the count or measure of buyers whose WTP is at least `p`.

### 2. WTP and consumer surplus

For buyer `i`, `WTP_i` is the maximum price the buyer is willing to pay for the relevant unit, bundle, or outcome. The unit, quantity, timing, and product specification must be fixed before comparing values.

For a transaction price `p`:

`Buyer surplus_i = WTP_i - p`.

For a continuous inverse-demand curve and quantity `Q` sold at a common price `p`:

`CS = integral from 0 to Q of [P(q) - p] dq`.

For linear inverse demand, when `p = P(Q)`:

`CS = 0.5 × (A - p) × Q`.

The demand curve represents WTP for successive units. It does not, by itself, identify a named individual's WTP unless the data and model are explicitly individual-level or the buyer ordering is known.

### 3. Seller reservation value, WTA, and producer surplus

The lectures express the seller side through cost and the supply curve rather than the term WTA. For the workshop, define the seller's WTA as the minimum acceptable amount for the specified transaction:

`WTA_j = incremental cash cost + opportunity cost + transaction-specific risk/constraint cost`.

This is a workshop operationalization of the lecture's marginal-cost and producer-surplus framework. It must not be replaced by average accounting cost without justification.

At transaction price `p`:

`Seller surplus_j = p - WTA_j`.

For a continuous supply or marginal-cost curve `MC(q)`:

`PS = integral from 0 to Q of [p - MC(q)] dq`.

If fixed costs affect the accept/reject decision, show them separately and include only avoidable or opportunity costs in the unit-level reservation value unless the decision horizon requires otherwise.

### 4. ZOPA and negotiated surplus

The lecture files do not use the label ZOPA. Practical 5B derives it transparently from the lecture definitions of WTP, cost, and surplus.

For one buyer and one seller, with values defined for the same transaction:

- a ZOPA exists when `WTP_buyer >= WTA_seller`;
- the feasible price interval is `[WTA_seller, WTP_buyer]`;
- ZOPA width and maximum gains from trade are `WTP_buyer - WTA_seller`;
- at negotiated price `p`, buyer surplus is `WTP_buyer - p`;
- seller surplus is `p - WTA_seller`;
- total surplus is `WTP_buyer - WTA_seller`.

The price allocates the surplus; it does not change total bilateral surplus in the frictionless one-unit model. With fees, taxes, financing, delivery risk, capacity, outside options, or multiple units, incorporate those items into the relevant reservation values before calculating the interval. If `WTP < WTA`, label the result **no positive ZOPA**; do not force a deal by selecting a midpoint.

For uncertain values, report a distribution or scenario range and the probability that `WTP >= WTA`, rather than a falsely precise interval.

### 5. Elasticity

Use the lecture convention that own-price elasticity is reported as a positive magnitude for downward-sloping demand:

`epsilon(P) = -D'(P) × P / D(P)`.

For linear direct demand `Q = alpha + beta P + gamma'X`, where `beta < 0`:

`epsilon = -beta × P / Q`.

For a log-log model `ln Q = alpha + beta ln P + gamma'X`, the signed elasticity is `beta`; report its magnitude as `-beta` when following the lecture pricing convention.

Elasticity is local to a price, quantity, segment, time horizon, and set of controls. Do not treat one coefficient as globally constant unless the functional form makes that assumption explicit.

### 6. Demand estimation and causal interpretation

The workshop must distinguish three claims:

1. **Descriptive:** observed price and quantity move together.
2. **Predictive:** the model predicts quantity under data-generating conditions similar to the training data.
3. **Causal:** changing price causes the estimated change in demand.

OLS supports a causal interpretation only when the conditional-zero-mean requirement is credible. Price is commonly endogenous because sellers respond to unobserved demand shocks, product quality, promotions, capacity, or competition. When endogeneity is plausible, use a credible design—randomized price/offer tests, valid instruments and 2SLS, or a justified quasi-experiment such as DID—before presenting a coefficient as a causal price response.

For IV/2SLS, the instrument must be relevant to price and excluded from the demand shock except through price. Report first-stage strength and the applicable endogeneity/overidentification diagnostics; tests do not substitute for a business argument about validity.

### 7. Pricing and profit optimization

Define profit over the relevant horizon:

`profit(Q) = P(Q)Q - C(Q)`.

For an interior differentiable solution, set `MR(Q) = MC(Q)`, then recover the price from the demand curve. For linear inverse demand and constant marginal cost `c`:

`Q* = (A - c) / (2B)` and `P* = (A + c) / 2`, subject to non-negativity and any capacity, inventory, policy, or segment constraints.

The first-order condition is a candidate, not sufficient proof. Practical computations must also check boundaries, discrete quantities, capacity, minimum order sizes, feasibility, and profit at candidate alternatives.

For segment pricing with common marginal cost, the lecture's inverse-elasticity condition is:

`P_i(1 - 1/epsilon_i) = MC`.

Any segmentation must also satisfy legal, ethical, operational, and no-arbitrage constraints.

## Practical 5 computation workflow

1. Define the decision, unit of analysis, horizon, market/segment, and feasible price range.
2. Audit transactions for price, quantity, product, customer/segment, time, promotion, availability, cost, and candidate demand shifters.
3. Specify direct or inverse demand and state its functional-form assumptions.
4. Separate association from causal identification; document why the selected estimation design is credible.
5. Estimate demand, quantify uncertainty, and compute elasticity at relevant operating points.
6. Construct revenue, cost, marginal revenue, and marginal cost; optimize profit subject to business constraints.
7. Calculate consumer, producer, and total surplus for the selected scenario.
8. For negotiation, define transaction-matched WTP and WTA, determine whether a ZOPA exists, and show how any proposed price allocates surplus.
9. Stress-test parameters, costs, capacity, and demand uncertainty; compare to a simple baseline.
10. Display assumptions, confidence/scenario ranges, solver or estimation status, and decision limitations in the dashboard.

## Required guardrails

- Never infer an individual's WTP merely by reading a point from an aggregate demand curve.
- Never call a price coefficient causal without an identification argument.
- Never compute WTA from buyer data; obtain seller costs, opportunity costs, constraints, and outside options.
- Never compare WTP and WTA defined for different quantities, bundles, dates, service levels, or risk allocations.
- Never report a ZOPA midpoint as an “optimal” negotiated price without an explicit bargaining rule or objective.
- Never optimize outside the credible support of the estimated demand data without labeling the result as extrapolation.
- Keep uncertainty visible; use scenario or probabilistic ZOPA analysis when reservation values are estimated.

## Workshop implementation consequence

Practical 5 remains two linked parts:

- **5A — Causal demand estimation and constrained pricing:** estimate an interpretable demand relationship, diagnose endogeneity, compute elasticity, and optimize price/profit within business constraints.
- **5B — WTP, WTA, surplus, and ZOPA:** calculate transaction-matched reservation values, trade feasibility, surplus, and the implications of alternative bargaining prices.

The practical may use synthetic data, but the data-generating process must contain known parameters so that demand, elasticity, WTP/WTA, and ZOPA outputs can be independently verified.
