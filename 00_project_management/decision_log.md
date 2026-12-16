# Decision Log

Record material decisions, alternatives, rationale, consequences, and supersession. Provisional choices must not be presented as final.

| ID | Date | Status | Decision | Rationale and consequences |
|---|---|---|---|---|
| ADR-001 | 2026-12-10 | Accepted | Develop through gated phases rather than generating all deliverables at once | Reduces rework and exposes technical and timing risks before full production |
| ADR-002 | 2026-12-10 | Accepted | Treat the master brief as the primary requirements source | Provides traceability; later changes require explicit decisions |
| ADR-003 | 2026-12-10 | Accepted | Create repository directories only when they contain useful artifacts | Avoids a large empty tree and keeps navigation clear |
| ADR-004 | 2026-12-10 | Accepted | Use synthetic or explicitly sanitized data until enterprise data is approved | Enables safe development without blocking on sensitive sources |
| ADR-005 | 2026-12-10 | Provisional | Use Python as the shared analytical language and Streamlit/Plotly as the default interactive layer | Matches the brief and lowers implementation fragmentation; each practical may justify an alternative |
| ADR-006 | 2026-12-10 | Provisional | Preserve the brief's two-day schedule as the initial timing budget | Provides planning constraints but remains subject to storyboard review and dry-run evidence |
| ADR-007 | 2026-12-10 | Accepted | Separate core teaching from optional appendix/reference depth | Protects accessibility and schedule while retaining rigor |
| ADR-008 | 2026-12-10 | Accepted | Require human review for any agentic workflow with external side effects | Reduces operational, privacy, and reputational risk |
| ADR-009 | 2026-12-10 | Accepted | Treat the QUANTRISK weekly lectures in `C:\Users\Carlo\Desktop\QUANTRISK` as the source of truth for portfolio, hedging, and quantitative-risk methodology | Establishes authoritative terminology, mathematics, and methodological guardrails for the workstream |
| ADR-010 | 2026-12-10 | Accepted | Reframe Practical 4 as enterprise capital allocation across inventory, capex, bank/liquid reinvestment, and approved investments | Preserves portfolio mathematics while matching corporate capital decisions rather than a stock-trading exercise |
| ADR-011 | 2026-12-10 | Accepted | Do not use stock options as the main investment vehicle | Options remain optional depth or a specific hedging instrument; primary hedging examples use operational exposures and forwards/futures where appropriate |
| ADR-012 | 2026-12-10 | Accepted | Make out-of-sample validation, estimation error, shrinkage/constraints, and downside-risk limits core to Practical 4 | Directly reflects Weeks 10–12 and prevents unstable plug-in optimization from being presented as reliable decision support |
| ADR-013 | 2026-12-10 | Accepted | Treat the BT5101 lectures in `C:\Users\Carlo\Desktop\BT5101_managerial_econ` as the source of truth for demand, pricing, WTP, surplus, and the economic basis of negotiation | Establishes authoritative formulas, assumptions, and terminology for Practical 5 while preserving the master brief's workshop scope |
| ADR-014 | 2026-12-10 | Accepted | Derive workshop WTA from incremental cost, opportunity cost, and transaction-specific constraints, and derive bilateral ZOPA as `[WTA, WTP]` only when `WTP >= WTA` | The lectures express seller value through cost/supply and do not explicitly name WTA or ZOPA; the derivation is transparent and consistent with their surplus framework |
| ADR-015 | 2026-12-10 | Accepted | Do not infer individual WTP from an aggregate demand curve or present an observational price coefficient as causal without identification | Prevents ecological overreach and endogenous-price bias in Practical 5 computations |
| ADR-016 | 2026-12-10 | Accepted | Make the demand-identification decision core to Practical 5A while keeping full IV/2SLS derivations optional | Participants must recognize when pricing recommendations need RCT, IV/2SLS, or quasi-experimental support without overloading the core workshop |
| ADR-017 | 2026-12-15 | Accepted | Use `carloida/ML_AI_workshop_2027_carloida` as the canonical portable GitHub repository for project context and future versioned work | Enables a clean laptop transfer and a single shared history for requirements, decisions, analyses, and deliverables |
| ADR-018 | 2026-12-15 | Accepted | Keep the original QUANTRISK and BT5101 source collections outside GitHub until distribution rights, confidentiality, and repository visibility are confirmed | The committed analyses preserve project continuity while avoiding accidental redistribution of lectures, student work, data, or saved models |
| ADR-019 | 2026-12-15 | Accepted | Treat endogeneity as a threat to causal interpretation rather than as a synonym for causality | Preserves the conceptual distinction between the causal question and the statistical condition that can bias an observational estimate |
| ADR-020 | 2026-12-15 | Accepted | Maintain both concise operational source analyses and detailed lecture/supporting-material references for QUANTRISK and BT5101 | The concise files govern workshop computations and translation; the detailed files preserve lecture sequence, assumptions, equations, file-level provenance, and reuse decisions for seamless transfer |
| ADR-021 | 2026-12-15 | Accepted | Provide a zero-backend static multipage companion frontend (`site/`) alongside Python/Streamlit lab assets | Enables instant public internet hosting, mobile/laptop QR-code access during live sessions, interactive math inspection without local setup friction, and transparent gap/readiness tracking |
| ADR-022 | 2026-12-16 | Accepted | Enforce agent-agnostic repository portability across Antigravity, OpenAI Codex, and Claude Code via `AGENTS.md`, `AGENT_INTEROPERABILITY.md`, and cross-platform `scripts/verify_all.py` | Prevents tool-private chat/artifact lock-in, unifies Windows PowerShell and Linux bash verification, and locks the `tercek.me`-style monochrome UI and first-person author voice across agents |
| ADR-023 | 2026-12-16 | Accepted | Use the BT5106 source analysis as the Day 1 supervised-learning methodological guide while retaining QUANTRISK and BT5101 authority for Day 2 | Organizes ML instruction around data, loss, structure, constraints and honest validation; original PDFs stay outside GitHub and Practical 3's batch-quality case remains provisional |
| ADR-024 | 2026-12-16 | Accepted | Use restrained light and dark navy palettes for the static workshop companion while preserving its split-grid editorial layout | User-selected theme supersedes the provisional monochrome palette; keeps text contrast, simple charts, and the existing theme toggle |
| ADR-025 | 2026-12-16 | Accepted | Show the supplied Blaine Group of Companies mark directly on the frontend background in the left rail | Identifies the workshop partner without changing the navy split-grid layout or adding a logo card; the prepared transparent PNG needs replacement with an official master if exact brand fidelity is required |

## Pending decisions

- Delivery mode: participant build, guided coding, instructor demonstration, or hybrid.
- Target participant baseline and cohort size.
- Concrete business scenario and dataset for each practical, including the inventory/capex/liquid-reinvestment universe for Practical 4.
- Local versus hosted infrastructure and corporate IT constraints.
- Email provider and permitted integration scope.
- API providers, funding, key distribution, quotas, and monitoring.
- Presentation generation stack after a small editability/rendering spike.
