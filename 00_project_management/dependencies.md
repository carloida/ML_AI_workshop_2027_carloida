# Dependencies and Open Inputs

This register captures inputs that materially affect design or delivery. Priority `P0` blocks Phase 0 exit, `P1` blocks a downstream workstream, and `P2` can be resolved later.

| ID | Priority | Dependency / question | Needed for | Current state | Safe fallback |
|---|---|---|---|---|---|
| DEP-001 | P0 | Participant roles, cohort size, math/programming baseline, and accessibility needs | Curriculum depth, pacing, lab design | Unknown | Assume mixed audience with spreadsheet literacy only |
| DEP-002 | P0 | Delivery date, venue, in-person/remote mode, and session constraints | Project plan and rehearsal schedule | Unknown | Continue content architecture without fixed release dates |
| DEP-003 | P0 | Target hardware, operating system, admin rights, network/proxy policy, and permitted software | Setup guide and all practicals | Unknown | Design modular demos and offline fixtures |
| DEP-004 | P0 | Academic lecture materials and existing assets | Accuracy, scope, references, storyboards | QUANTRISK and BT5101 source analyses are committed; the 15 BT5106 PDFs are now mapped in `01_academic_resources/foundations_of_business_analytics/source_analysis.md` for Day 1 ML. The image-based quiz remains unreviewed and other Day 1 topics need sources. | Use the master brief outside the reviewed workstreams |
| DEP-005 | P0 | Approved scenario for each of five practicals | Data models and acceptance criteria | Unknown | Develop scenario-selection criteria and synthetic candidates |
| DEP-006 | P0 | Availability, ownership, and sanitization approval for enterprise data | Practical realism and final datasets | Unknown | Generate clearly labeled synthetic datasets |
| DEP-007 | P1 | Power BI Desktop availability and PostgreSQL connectivity | Practical 1 | Unknown | Provide prebuilt exports/screenshots or a Python dashboard fallback |
| DEP-008 | P1 | n8n deployment and permitted email provider integration | Practical 2 | Unknown | Use sample `.eml`/JSON fixtures and a local read-only workflow |
| DEP-009 | P1 | OpenAI/Anthropic API availability, budget, and key-management policy | AI labs and practical 2 | Unknown | Instructor demonstration, mock responses, or participant-provided sandbox keys if approved |
| DEP-010 | P1 | Selected ML business problem and labeled data, prediction time, action, and error-cost matrix | Practical 3 | Unknown; BT5106-informed batch-quality case is a provisional design | Synthetic batch-quality example with explicit leakage trap and cost assumptions |
| DEP-011 | P1 | Approved enterprise capital-allocation scenario: inventory, capex, bank/liquid alternatives, budget, liquidity floor, and risk tolerance | Practical 4 | Unknown | Build a versioned synthetic company scenario with known cash-flow and risk-driver assumptions |
| DEP-017 | P1 | Relevant FX, commodity, interest-rate, and operational exposures plus approved hedging instruments | Practical 4 hedging module | Unknown | Use a manufacturer FX-forward case and clearly labeled synthetic exposures |
| DEP-012 | P1 | Transaction-level price, quantity, product/segment, time, promotion, availability, cost/opportunity-cost, capacity, candidate demand shifters, and a credible price-identification strategy | Practical 5 | Unknown | Versioned synthetic demand and negotiation system with known parameters, explicit endogeneity, and independently verifiable WTP/WTA/ZOPA outputs |
| DEP-013 | P1 | Solver/package installation support | Optimization demos and practical 4 | Unknown | SciPy baseline and precomputed validated outputs |
| DEP-014 | P2 | Corporate presentation template, brand rules, fonts, and logo permissions | Final slide design | Unknown | Neutral professional visual system |
| DEP-015 | P2 | GitHub or other repository hosting authorization | Starter/checkpoint distribution | Unknown | Local versioned archive packages |
| DEP-016 | P2 | Post-workshop distribution and retention policy | Reference materials and data lifecycle | Unknown | Distribute only approved, non-sensitive artifacts |
| DEP-018 | P1 | Authorized transfer or reacquisition of the original QUANTRISK and BT5101 source folders on the next laptop | Source-level verification, citations, and reuse of lecture notebooks | Original files remain on the first laptop and are intentionally excluded from GitHub | Continue from committed analyses; reacquire originals privately before source-specific publication |

## Recommended next information request

Request a single intake bundle containing: audience profile, delivery constraints, corporate IT constraints, academic resources, existing templates, candidate business processes/data, and the user's priority ranking of the five practicals. This is more efficient than resolving each dependency in isolation.
