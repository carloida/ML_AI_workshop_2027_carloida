# Two-Day Workshop Plan and Comprehensive Gap Analysis

Status: **Draft v1.0 — Ready for Sponsor & Instructor Review**  
Date: **2026-12-15**  
Authority alignment: `master_project_brief.md`, `decision_log.md` (ADR-001 to ADR-020), `01_academic_resources/quantitative_risk_management/source_analysis.md` (QUANTRISK), and `01_academic_resources/managerial_economics/source_analysis.md` (BT5101).

---

## 1. Executive Summary & Pedagogical Architecture

**Workshop Title:** Applied AI, Business Analytics and Decision Science  
**Subtitle:** From Machine Learning and Intelligent Automation to Mathematical Optimization and Commercial Decision-Making  
**Format:** Two days, 8:30 AM – 5:00 PM daily (17 total wall-clock hours; 14.0 net instructional hours + 3.0 hours breaks/lunch)  
**Target Cohort:** Corporate engineers, analysts, managers, and business professionals with mixed mathematical and programming backgrounds (baseline assumption: spreadsheet and business-process literacy; no prior Python, SQL, ML, or optimization required on the core path).

### 1.1. Unifying Enterprise Narrative

Rather than presenting disconnected academic topics, the two days follow a single progression across enterprise decision-making:

1. **Day 1 — Structuring Data, Predicting Outcomes, and Automating Work Safely:**  
   How raw spreadsheets, operational records, images, and unstructured text/emails are transformed into governed BI pipelines (Practical 1), bounded human-reviewed agentic workflows (Practical 2), and validated predictive ML applications (Practical 3).
2. **Day 2 — Optimizing Capital, Managing Risk, and Engineering Commercial Decisions:**  
   How uncertain estimates are translated into optimal resource commitments across inventory, capex, and liquid reserves with downside-risk limits and targeted hedges (Practical 4, QUANTRISK-aligned), and how causal demand estimation, operational reservation values, and bilateral negotiation analytics guide pricing and deal-making (Practicals 5A & 5B, BT5101-aligned).

### 1.2. Required Instructional Standards per Module

Every core concept block follows the **Six-Question Method Standard** (`AGENTS.md`) and the **Five-Move Facilitation Pattern** (`03_workshop/learning_path.md`):

- **Six-Question Coverage:** (1) *What is it?* (2) *Why does it matter?* (3) *How does it work mathematically/computationally?* (4) *When does it apply?* (5) *What are its limitations/failure modes?* (6) *What is the enterprise business use?*
- **Five-Move Facilitation:** (1) Start from a concrete business decision → (2) Trace one small transparent numerical example → (3) Interact with a runnable simulation or lab → (4) Interrogate what makes the output invalid or unsafe → (5) Connect directly to an afternoon practical.
- **Tiered Delivery Model:** Each afternoon practical uses **Starter → Checkpoint → Completed** snapshots so spreadsheet-level participants reach a working business milestone while experienced coders can complete stretch extensions using OpenAI Codex and Claude Code.

---

## 2. Day 1 Master Plan — Artificial Intelligence, Applied Machine Learning & Controlled Agentic Systems

**Day 1 Theme:** *How machines represent information, learn predictive patterns from data, and execute bounded workflows under human governance.*

### 2.1. Day 1 Timed Schedule & Module Blueprint

| Time | Mins | Session ID & Title | Core Concepts & Mathematical Intuition | Interactive Proof / Artifact | Methodological Guardrails |
|---|---:|---|---|---|---|
| **08:30–08:40** | 10 | **D1-M01:** AI & Enterprise Analytics Landscape | AI vs ML vs DL vs GenAI vs Agentic AI vs deterministic rules; Supervised, Unsupervised, Self-Supervised, RL; Descriptive → Diagnostic → Predictive → Prescriptive → Automation taxonomy | Scenario sorting matrix (manufacturing, finance, procurement, ops) | Not every business problem needs ML or an LLM; match simplest valid method to decision |
| **08:40–09:05** | 25 | **D1-M02:** Regression & Tree-Based Models | Linear regression ($\hat{y} = \beta_0 + \beta_1 x$, OLS residuals), polynomial/nonlinear fits, logistic regression classification; Decision trees (Gini/entropy splits), Random Forest (bagging variance reduction), Gradient Boosting / LightGBM (sequential error/gradient fitting) | Interactive OLS residual & polynomial overfitting explorer; recursive tree boundary visualizer | Logistic regression classifies probabilities despite its name; ensembles reduce interpretability |
| **09:05–09:25** | 20 | **D1-M03:** Feature Engineering & ML Pipelines | Raw fields vs engineered features (lags, rolling windows, ratios, one-hot/ordinal encoding, scaling); 20-stage ML lifecycle; Scikit-learn `Pipeline` & `ColumnTransformer` | Timestamp-to-feature transformation walkthrough + leakage trap quiz | Fit imputers/scalers/encoders on **training split only**; feature quality beats model complexity |
| **09:25–09:45** | 20 | **D1-M04:** Evaluation Metrics & Generalization | Regression: MAE, MSE, RMSE, $R^2$, Adjusted $R^2$, MAPE zero/asymmetry traps; Classification: Confusion matrix, Precision, Recall, F1, ROC-AUC, PR-AUC; Payoff-optimal thresholding (QUANTRISK W1–3); Train/Val/Test & chronological splitting | Interactive classification threshold & cost-of-error simulator (missed defect vs false rejection) | High training accuracy is not proof; chronological split mandatory for time-ordered data |
| **09:45–10:00** | 15 | **D1-M05:** Glass Box vs. Black Box & Explainability | Directly interpretable models (linear/logistic, shallow trees, GAMs) vs complex ensembles/deep nets; coefficients, permutation importance, global vs local SHAP | Side-by-side glass-box vs gradient-boosted prediction decomposition | Never claim black-box models are always more accurate or lack internal math structure |
| **10:00–10:15** | 15 | *Morning Break* | *Buffer & informal Q&A* | — | — |
| **10:15–10:30** | 15 | **D1-M06:** Tensors & Numerical Representation | Scalar `()` → Vector `(d,)` → Matrix `(H,W)` → Rank-3/4 tensors `(B,H,W,C)` & `(B,T,D)`; shape, axes, slicing, broadcasting, matrix multiplication (`A @ B`) | Interactive tensor shape inspector & RGB channel slicer | Explicitly note channels-first vs channels-last conventions; bridge to Day 2 covariance $\Sigma$ |
| **10:30–10:45** | 15 | **D1-M07:** Artificial Neural Networks | Single neuron $z = w^\top x + b$, $a = \sigma(z)$; Sigmoid, ReLU, Tanh, Softmax; hidden layers and forward propagation as stacked nonlinear regressions | Interactive single-neuron & 2-layer decision-boundary demo | Show continuity from linear/logistic regression rather than treating ANNs as magic |
| **10:45–11:00** | 15 | **D1-M08:** CNNs & Visual Pattern Recognition | Pixel matrices, $3\times 3$ sliding kernel cross-correlation arithmetic, predefined edge/sharpen/blur kernels vs learned hierarchical filters, pooling, classification head | Interactive $3\times 3$ sliding kernel calculator + real trained CNN feature maps | Label illustrative diagrams separately from actual trained CNN activations; avoid anthropomorphizing deep layers |
| **11:00–11:20** | 20 | **D1-M09:** Gradient Descent & Backpropagation | Loss landscapes (MSE, Cross-Entropy); update rule $\theta_{t+1} = \theta_t - \eta \nabla L(\theta_t)$; learning-rate regimes; chain-rule computational graph with worked numerical pass | 1D/2D gradient descent step simulator + worked numerical backprop table | Backprop computes gradients; optimizer updates weights; normal LLM chat inference **does not** retrain weights |
| **11:20–11:40** | 20 | **D1-M10:** Transformers & Large Language Models | RNN sequential bottleneck → *Attention Is All You Need* (2017); subword tokens, embeddings, $\text{Attention}(Q,K,V)=\text{softmax}(QK^\top/\sqrt{d_k})V$; decoder-only next-token pretraining vs fine-tuning vs RAG vs tool use; temperature & hallucinations | Token-to-embedding trace + worked $3\times 3$ attention weight heatmap | Attention weights are not a complete explanation of reasoning; distinguish public architecture facts from proprietary LLM internals |
| **11:40–12:00** | 20 | **D1-M11:** Governed Agentic AI & AI-Assisted Dev | Deterministic workflow vs chatbot vs bounded agent (`Observe → Plan → Permitted Tool → Validate → Human Review`); MCP overview; Codex & Claude Code workflow (`Problem → Plan → Build → Test → Validate`) with `AGENTS.md`/`CLAUDE.md` | Good-vs-poor prompt clinic + prompt-injection defense trace (`04_labs/agentic_ai`) | Code that runs without error is not automatically business-correct; prioritize auditable workflows over unrestricted autonomy |
| **12:00–13:00** | 60 | *Lunch Break* | *Environment sanity check on lab stations* | — | — |
| **13:00–14:15** | 75 | **Practical 1:** Excel to Automated Business Intelligence | Audit legacy operational Excel workbook → map workflow & data grain → design 3NF PostgreSQL schema + ERD → run validated Python ETL with record/KPI reconciliation → build dynamic Power BI dashboard & DAX measures | PostgreSQL schema, Python ETL script, validation log, KPI dictionary, Power BI dashboard | Distinguish `pgAdmin` (admin UI) from PostgreSQL server; do not misstate DirectQuery as continuous streaming |
| **14:15–15:30** | 75 | **Practical 2:** Agentic AI Email Intelligence Assistant | n8n (or offline local Python/JSON sandbox) workflow: ingest thread batch → sanitize untrusted text → extract typed JSON (`ACTION`/`DECISION`/`INFORMATION`) → compute priority vs task precedence (DAG) → output daily brief + human-gated draft replies | n8n workflow JSON / local runner, JSON schema, daily HTML brief, human-approval queue | Treat email bodies as **untrusted data** (prompt-injection resistant); never invent deadlines; outbound sending disabled/gated |
| **15:30–15:45** | 15 | *Afternoon Break* | *Reset & Practical 3 dataset briefing* | — | — |
| **15:45–17:00** | 75 | **Practical 3:** End-to-End Machine Learning Application | Enterprise supervised problem → EDA & leakage audit → chronological/holdout split → Scikit-learn pipeline → Naive baseline vs Glass-box vs Random Forest vs LightGBM → untouched test metrics + SHAP + Streamlit/web predictor | Saved inference pipeline, model comparison report, SHAP plots, interactive predictor UI | Never fabricate metrics; untouched test set evaluated once; display operational limitations alongside predictions |

### 2.2. Day 1 Optional / Appendix Extensions

Moved to appendix slides and stretch notebooks to protect core pacing (`ADR-007`):
- Unsupervised & supplementary methods: K-means, PCA, Isolation Forest, Support Vector Machines, ARIMA/time-series specifics.
- Full multi-layer matrix calculus derivations for backpropagation and Adam momentum terms.
- Encoder-only vs Encoder-Decoder architectural deep dives and RLHF/DPO loss equations.
- React + FastAPI production ML serving patterns (Streamlit/Gradio remains the workshop default).

---

## 3. Day 2 Master Plan — Mathematical Optimization, Capital Allocation & Managerial Economics

**Day 2 Theme:** *From predicting what might happen to optimizing capital, hedging specific exposures, identifying causal price response, and structuring mutually beneficial commercial deals.*

### 3.1. Day 2 Timed Schedule & Module Blueprint

| Time | Mins | Session ID & Title | Core Concepts & Mathematical Intuition | Interactive Proof / Artifact | Methodological Guardrails |
|---|---:|---|---|---|---|
| **08:30–09:00** | 30 | **D2-M01:** Mathematical Optimization & Operations Research | Transition from prediction to prescription; decision variables $x$, parameters, objective $f(x)$, equality/inequality constraints, feasible region; LP, MILP, QP, Convexity; Day 1 weight optimization vs Day 2 business decision optimization | Interactive 2D feasible-region, active-constraint & objective-contour explorer | Always inspect solver status (`optimal`, `infeasible`, `unbounded`) and sensitivity to binding constraints |
| **09:00–09:30** | 30 | **D2-M02:** Enterprise Capital Allocation, Diversification & Risk | **QUANTRISK-aligned reframing (`ADR-010`):** allocating retained earnings $B$ across inventory, capex projects, liquid bank/treasury reinvestment, and approved investments; $\mathbb{E}[R_p]=w^\top\mu$, $\text{Var}(R_p)=w^\top\Sigma w$, shared macro/operational risk scenarios | Multi-category scenario return & covariance matrix builder (connecting back to Day 1 matrices) | Stock options are **not** the primary investment vehicle (`ADR-011`); do not model lumpy capex/inventory as continuously tradable stocks |
| **09:30–10:00** | 30 | **D2-M03:** Robust Frontiers, Downside Risk & Targeted Hedging | *Estimated* vs *true* vs *realized* holdout frontier (QUANTRISK W10–12); estimation error in $\mu$ and $\Sigma$; shrinkage, long-only bounds, liquidity/safety-buffer floors; VaR vs coherent Expected Shortfall (ES); diversification vs targeted hedging $h^* = \text{Cov}(\Delta S,\Delta F)/\text{Var}(\Delta F)$ for FX/commodity forwards | In-sample vs out-of-sample frontier degradation demo + FX forward hedge ratio & basis-risk simulator | Hedging reduces specific factor exposure while giving up upside and incurring cost; prevent look-ahead bias in rolling validation |
| **10:00–10:15** | 15 | *Morning Break* | *Buffer & Q&A* | — | — |
| **10:15–10:45** | 30 | **D2-M04:** Causal Demand Estimation, Endogeneity & Elasticity | **BT5101-aligned (`ADR-013`):** Direct demand $Q=D(P,X)$ & linear inverse demand $P(Q)=A-BQ$; Descriptive vs Predictive vs Causal claims; **Endogeneity** as a statistical threat to causal price identification (`ADR-019`) and remedies (RCTs, IV/2SLS logic, DID); local own-price elasticity magnitude $\varepsilon(P) = -D'(P)\frac{P}{D(P)}$ | Endogenous vs identified demand slope simulator (unobserved promo/demand shocks biasing OLS) + linear vs log-log elasticity curves | Never call an observational OLS price slope causal without a credible identification design; elasticity is local on linear curves |
| **10:45–11:15** | 30 | **D2-M05:** Willingness to Pay, Operational WTA & Economic Surplus | Individual $\text{WTP}_i$ vs market demand (horizontal quantity summation); Consumer Surplus $\text{CS}=\frac{1}{2}(A-p)Q$ (linear); **Operational seller WTA (`ADR-014`):** $\text{WTA}_j = \text{incremental cash cost} + \text{opportunity cost} + \text{transaction risk/constraint cost}$; Producer Surplus | Discrete-buyer step demand builder + seller WTA cost-stack decomposition | **Ecological guardrail (`ADR-015`):** never infer a named customer's WTP from an aggregate demand curve; never equate WTA naively to average accounting cost |
| **11:15–11:35** | 20 | **D2-M06:** Zone of Possible Agreement (ZOPA) & Negotiation Economics | Transaction-matched bilateral trade: ZOPA exists iff $\text{WTP}_{\text{buyer}} \ge \text{WTA}_{\text{seller}}$ on interval $[\text{WTA},\text{WTP}]$; Buyer surplus $\text{WTP}-p$, Seller surplus $p-\text{WTA}$, Total gains $\text{WTP}-\text{WTA}$; BATNA, negative-gap ("No positive ZOPA"), multi-attribute deal structuring, probabilistic ZOPA | Interactive bilateral ZOPA, BATNA & uncertainty simulator | Price divides surplus rather than changing frictionless 1-unit total surplus; never force a midpoint when $\text{WTP}<\text{WTA}$ |
| **11:35–12:00** | 25 | **D2-M07:** Constrained Pricing & Profit Optimization | $\text{TR}(Q)=AQ-BQ^2$, $\text{MR}(Q)=A-2BQ$, $\Pi(Q)=P(Q)Q-C(Q)$; interior candidate $\text{MR}=\text{MC}$ ($Q^*=\frac{A-c}{2B}$, $P^*=\frac{A+c}{2}$); volume vs revenue vs profit optima; capacity/inventory/floor constraints; segment inverse-elasticity rule $P_i(1-1/\varepsilon_i)=\text{MC}$ | Constrained revenue/cost/profit & capacity-cliff pricing optimizer | First-order $\text{MR}=\text{MC}$ is a candidate only—always check capacity boundaries and flag extrapolation outside observed price data |
| **12:00–13:00** | 60 | *Lunch Break* | *Solver & Practical 4 environment check* | — | — |
| **13:00–14:30** | 90 | **Practical 4:** Enterprise Capital Allocation & Risk Hedging | Allocate retained earnings across inventory lots, capex candidates (continuous/binary), and bank/treasury liquidity → compare manual baseline vs naive plug-in vs shrunk/constrained optimizer → test on holdout scenarios with ES & liquidity floor → size & stress-test FX/commodity forward hedge | Optimization notebook/module, solver feasibility & constraint report, holdout comparison, Streamlit/web allocation & hedge dashboard | Enforce common horizon & units; zero look-ahead in holdout; explicit solver status; educational framing (not investment advice) |
| **14:30–14:45** | 15 | *Afternoon Break* | *Transition to Commercial Analytics* | — | — |
| **14:45–15:45** | 60 | **Practical 5A:** Causal Demand Estimation & Constrained Pricing | Audit transaction records → diagnose price endogeneity & compare naive OLS vs identified specification (RCT/IV-backed synthetic or approved data) → compute local elasticity & uncertainty bands → optimize price under cost & capacity constraints | Econometric diagnostic table, identification statement, demand/revenue/profit curves, pricing simulator | Explicit identification statement mandatory (`ADR-016`); highlight supported empirical price range vs extrapolation zone |
| **15:45–16:30** | 45 | **Practical 5B:** WTP, WTA & Bilateral ZOPA Analytics | Specify transaction-matched buyer WTP sources and build operational seller WTA (incremental + opportunity + constraint cost) → evaluate ZOPA feasibility, surplus allocation across candidate prices, outside-option shifts, and uncertainty intervals | Bilateral negotiation calculator, surplus waterfall, scenario/Monte Carlo ZOPA feasibility readout | Match unit, bundle, timing, delivery, and risk terms before comparing WTP and WTA (`R20`) |
| **16:30–17:00** | 30 | **D2-Capstone:** Enterprise Formulation & Governance Clinic | Teams complete a 1-page **Enterprise Decision & AI Blueprint** on a real company workflow: decision framing, analytical family, data/identification needs, Codex/Claude build plan, validation tests, and human-review boundary | Completed team Problem-to-Production Canvas + post-workshop roadmap | Anchor commitments on realistic, auditable pilot scope rather than unvalidated autonomy |

### 3.2. Day 2 Optional / Appendix Extensions

- Full Two-Stage Least Squares (2SLS) matrix algebra, weak-instrument Cragg-Donald/Kleibergen-Paap thresholds, Hausman and Sargan/Hansen J-test derivations (`ADR-016`).
- Second-degree nonlinear pricing menus (incentive-compatibility & participation constraints, BT5101 L8–L9) and multi-armed bandit dynamic pricing (`L10`).
- Option payoffs, Black-Scholes/binomial delta hedging, Greeks, EWMA/GARCH volatility forecasting, and Extreme Value Theory (EVT) tail fitting (QUANTRISK W4–5, W12).

---

## 4. Comprehensive Gap Analysis

An audit of the current repository against the 31+ deliverables in `master_project_brief.md` and the controls in `00_project_management/` reveals **four distinct categories of gaps** that must be closed systematically before live delivery.

### 4.1. Gap Summary Matrix

| Gap ID | Category | Current Repository State | Target Workshop Requirement | Severity | Recommended Resolution |
|---|---|---|---|---|---|
| **GAP-01** | **Day 1 Morning Pacing Compression** | 11 theory modules packed into 195 minutes (six blocks are 15–20 mins each with 0-min transition buffers) | Smooth comprehension for a mixed cohort plus live math/visual demos and questions (`R01`) | **High** | Enforce "One Equation + One Visual + One Business Case" cap per 15-min module; pre-open all demos in single-click browser tabs; move secondary algorithms (SVM, PCA, RNN math) strictly to appendix |
| **GAP-02** | **AI-Assisted Coding Onboarding Deficit** | Codex & Claude Code methodology (`Section 19`) shares a single 20-min slot (`11:40–12:00`) with Agentic AI | Participants must use Codex/Claude Code across 5 afternoon labs without generating broken or opaque code (`R14`) | **High** | Embed a 10-min live instructor build walkthrough at the start of Practical 1 (1:00 PM) and supply structured **Prompt & Verification Cards** (`Inspect → Plan → Implement → Validate`) inside every practical |
| **GAP-03** | **Day 1 Afternoon Stack Context-Switching** | Practicals 1–3 require PostgreSQL + pgAdmin + Power BI + n8n + Email API + Python + Scikit-learn/LightGBM/SHAP + Streamlit in one afternoon (3 × 75m) | Novice-friendly execution within 75 mins per lab without 30-min setup stalls (`R03`, `R12`) | **High** | Use pre-built **Checkpoint Snapshots** (`starter/`, `checkpoint/`, `completed/`) and offline browser/Python fallbacks if corporate laptops block PostgreSQL, Power BI, or n8n ports |
| **GAP-04** | **Missing Core Practical & Demo Implementations** | Only 2 toy scripts exist (`04_labs/ml_fundamentals/linear_regression.py` and `04_labs/agentic_ai/agent_workflow.py`); Practicals 1–5 and the 37 brief demos (`D07`, `D12`) are unbuilt | Five tested vertical business applications + interactive math demonstration catalog | **High** | Build a unified interactive web demonstration suite immediately (started in `site/`) and develop Practicals 1–5 in vertical slices during Phases 3–4 using a shared synthetic enterprise company dataset |
| **GAP-05** | **Missing Synthetic Fallback Data Generators** | `D13` is `Blocked` awaiting company files; no synthetic enterprise data generator exists yet | Sanitized corporate datasets OR deterministic synthetic datasets with known ground-truth parameters | **High** | Author deterministic Python synthetic generators for one fictional industrial/commercial enterprise (*"Blaine Manufacturing & Distribution"*) covering: Excel ops log (P1), 25-email inbox with 2 prompt-injection traps (P2), quality/lead-time table (P3), inventory/capex/FX scenarios (P4), and endogenous-price + IV transaction log (P5) |
| **GAP-06** | **Unresolved Sponsor & IT Intake (`DEP-001` to `DEP-017`)** | 17 open dependencies (6 `P0`, 8 `P1`, 3 `P2`): cohort size, skill mix, device admin rights, API budgets, email policy, actual company datasets | Confirmed delivery mode, environment permissions, and approved business scenarios (Phase 0 Exit Gate) | **High** | Send a consolidated **1-Page Sponsor & IT Intake Checklist** rather than piecemeal questions; lock safe offline/synthetic defaults 3 weeks pre-workshop |
| **GAP-07** | **Day 1 Academic Reference Parity** | Day 2 has exhaustive committed analyses (`QUANTRISK` & `BT5101`, 86 files mapped); Day 1 (`ML`, `DL/CNNs`, `Transformers`, `Agentic AI`) has no `01_academic_resources/` subfolders yet | Authoritative citations, consistent notation, and verified primary references (e.g., Vaswani et al. 2017, Goodfellow et al., Scikit-learn/MCP specs) | **Medium** | Add concise reference & notation guides for Day 1 pillars during Phase 1 storyboard creation; transfer external QUANTRISK/BT5101 originals privately if source notebooks are reused (`DEP-018`) |
| **GAP-08** | **Storyboards, Editable PPTX Decks & Speaker Notes** | `D03`, `D04`, `D05` are `Not started` | Two 16:9 editable corporate PowerPoint decks generated reproducibly from approved storyboards | **Medium** | Complete slide-by-slide storyboards in Phase 1 *before* writing `python-pptx`/`PptxGenJS` builders (`ADR-001`), separating core teaching slides from appendix decks |
| **GAP-09** | **Pre-Workshop Diagnostic, Setup & Assessment Kit** | No pre-workshop skill survey, machine verification script for participants, or capstone rubric (`D21`, `D25`, `D28`) | Smooth Day 1 8:30 AM start and measurable learning evidence | **Medium** | Create a 5-minute pre-workshop participant survey, a zero-dependency `preflight_check.py` environment test, and the 1-page Capstone Decision Canvas |

---

### 4.2. Deep-Dive Pacing & Instructional Audit

1. **Time-Budget Reality Check:**
   - **Day 1:** 195 mins morning theory + 225 mins afternoon labs = **420 net instructional minutes**.
   - **Day 2:** 195 mins morning theory + 195 mins afternoon labs + 30 mins capstone synthesis = **420 net instructional minutes**.
   - **Structural Asymmetric Observation:** Day 2 includes a dedicated **30-minute synthesis & enterprise application block** (`4:30–5:00 PM`), whereas Day 1 ends abruptly at `5:00 PM` inside Practical 3.  
     *Mitigation:* Reserve the final **10 minutes of Practical 3 (`4:50–5:00 PM`)** for a Day 1 wrap-up connecting predictive outputs (`ŷ` and probabilities) directly to Day 2's prescriptive question (*"Now that we can predict demand or risk, how do we optimize the decision?"*).

2. **Cross-Day Mathematical Continuity Check:**
   - **Linear Regression (`D1-M02`) → Econometric Demand (`D2-M04`):** Day 1 teaches $\hat{y} = \beta_0 + \beta_1 x$ for prediction; Day 2 explicitly contrasts predictive OLS against causal demand identification $Q = \alpha + \beta P + \gamma^\top X + \varepsilon$ when $P$ is endogenous. *(Strong bridge — ensure consistent notation or explicit notation-mapping slide!)*
   - **Tensors & Matrices (`D1-M06`) → Covariance Quadratic Form (`D2-M02`):** Day 1 introduces vectors/matrices and dot products (`wᵀx`); Day 2 reuses exact vector-matrix operations for expected return $w^\top \mu$ and variance $w^\top \Sigma w$. *(Strong bridge!)*
   - **Gradient Descent (`D1-M09`) → Constrained Mathematical Optimization (`D2-M01`):** Day 1 optimizes unconstrained model weights $\theta$ over training loss; Day 2 optimizes constrained business decisions $x$ over feasible sets. *(Explicitly highlighted in `D2-M01`!)*
   - **Payoff-Optimal Thresholding (`D1-M04`) → Risk & Surplus Decisions (`D2-M03` / `D2-M07`):** Connects classification error costs on Day 1 to asymmetric downside risk (Expected Shortfall) and profit maximization on Day 2.

---

## 5. Actionable Execution Roadmap (Closing Phase 0 → Phase 3)

To transition cleanly from **Phase 0 (Discovery & Foundation)** into **Phase 1 (Instructional Architecture)** and **Phase 3 (Interactive Demo & Data Foundation)**:

1. **Immediate Companion Web Portal (`site/` — Completed in this iteration):**
   - Provide a fast, zero-backend, mobile-and-desktop responsive multipage web application that hosts the Day 1 & Day 2 curriculum, interactive mathematical simulators (OLS/Overfitting & Thresholding, Enterprise Capital Allocation & FX Hedging with solver feasibility, and Causal Demand/Pricing + Bilateral ZOPA), the live Gap & Readiness tracker, and a built-in QR code share modal for instant participant access.
2. **Sponsor & IT Decision Lock (Next Gate — Closes `GAP-06`):**
   - Confirm cohort profile, lab delivery mode (recommended: **Hybrid Guided Checkpoints**), and IT permissions using the 10-point decision list in `PROJECT_HANDOFF.md`.
3. **Synthetic Enterprise Data Spine (Next Technical Slice — Closes `GAP-05`):**
   - Build deterministic data generators for all 5 practicals under a single synthetic corporate scenario so development proceeds unblocked while awaiting sanitized company files.
4. **Timed Slide Storyboards (Phase 1 Exit — Closes `GAP-01`, `GAP-02`, `GAP-08`):**
   - Map every 15–30 minute morning block to a strict slide budget (~1 slide per 2–2.5 minutes, i.e., 6–12 core slides per block) with visual specs and exact practical handoffs.
