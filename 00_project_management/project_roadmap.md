# Project Roadmap

Status: **Active — Phase 0**

Baseline date: 2026-12-10

Primary requirements source: `master_project_brief.md`

## Delivery strategy

The workshop will be developed through gated increments. A phase may overlap with the next only when its unresolved items do not invalidate downstream work. Every gate requires an explicit review of scope, timing, dependencies, risks, and evidence of validation.

## Phases and gates

| Phase | Purpose | Principal outputs | Exit gate |
|---|---|---|---|
| 0. Discovery and foundation | Establish requirements, constraints, source material, audience assumptions, and project controls | Master brief, baseline curriculum and schedule, resource inventory, decisions, risks, dependencies, tracker | Sponsor confirms audience, delivery constraints, practical priorities, and available source material |
| 1. Instructional architecture | Turn the brief into teachable outcomes and a timed narrative | Learning objectives, prerequisite map, assessment approach, Day 1 and Day 2 storyboards, demonstration map | Storyboards fit the available teaching time and every core outcome has evidence |
| 2. Technical spikes | Prove the riskiest technologies and integrations early | Environment checks; PostgreSQL, Power BI, n8n, email, API, PyTorch, CVXPY, Streamlit feasibility notes; small prototypes | Critical stack choices are feasible in the target corporate environment; fallbacks are defined |
| 3. Shared data and demo foundation | Establish reusable datasets, utilities, visual identity, and numerical demonstrations | Synthetic data generators, shared Python package, chart theme, core interactive demos, validation fixtures | Core demonstrations run reproducibly and produce reusable presentation assets |
| 4. Practical applications | Build five applications in vertical slices | Starter, checkpoint, completed versions; data; tests; prompts; participant and instructor instructions | Each practical passes functional validation and a timed novice dry run |
| 5. Presentations and teaching assets | Produce the editable Day 1 and Day 2 decks from approved storyboards | PPTX files, generation sources, diagrams, equations, charts, notes, appendix slides | Every slide is rendered and inspected; timing and practical links are verified |
| 6. Integration and participant experience | Make setup and delivery coherent end to end | Setup guide, handbook, repositories, credential procedures, troubleshooting, instructor runbook | A clean-machine rehearsal completes without undocumented intervention |
| 7. Quality assurance and dry runs | Validate correctness, timing, resilience, and learning flow | Test reports, dry-run results, issue log, revised schedule, contingency plan | Two-day rehearsal fits the schedule; severity 1–2 defects are closed or explicitly accepted |
| 8. Release and handoff | Package a reproducible workshop release | Versioned deliverables, final tracker, archive, post-workshop references | Sponsor acceptance and release checklist completion |

## Recommended immediate sequence

1. Collect and inventory academic resources and any existing workshop assets.
2. Confirm participant profile, cohort size, hardware, network, software permissions, and delivery mode.
3. Select the concrete business scenario and fallback dataset for each practical.
4. Decide whether participants build locally, use prepared environments, or follow instructor-led demonstrations.
5. Convert the baseline curriculum into Day 1 and Day 2 slide storyboards.
6. Run technical spikes on Power BI/PostgreSQL, n8n email integration, and the five practical application stacks.

## Phase 0 exit criteria

- [ ] Audience baseline and prerequisite assumptions approved.
- [ ] Cohort size, venue, device ownership, network access, and administrator rights confirmed.
- [ ] Academic resources inventoried and mapped to topics.
- [ ] Five practical business scenarios selected.
- [ ] Enterprise-data availability and sanitization path confirmed.
- [ ] Power BI, PostgreSQL, n8n, email, API, and package-install constraints confirmed.
- [ ] API funding, credentials, and usage controls agreed.
- [ ] Workshop learning outcomes and assessment approach approved.
- [ ] Provisional schedule accepted as the storyboard timing budget.
