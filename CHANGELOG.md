# Changelog

All notable project changes are recorded here. Dates use Asia/Singapore time.

## [Unreleased]

### Fixed — 2026-12-16 (Transparent Blaine logo placement)

- Removed the logo's white/black presentation surface, padding, and border from all five frontend pages. The transparent PNG now sits directly on the navy or light page background; checked desktop and narrow layouts in both themes.

### Fixed — 2026-12-16 (Desktop frontend refresh)

- Replaced the shortcut's permissive server reuse with a local preview check that verifies this repository's current `index.html` and no-cache response headers; occupied or stale ports are skipped.
- Added a dependency-free local preview server that sends `Cache-Control: no-store`, and made each shortcut launch open a fresh URL. Restarted the old port-8080 server and verified the live page and logo asset.

### Added — 2026-12-16 (Blaine workshop branding)

- Added the Blaine Group of Companies logo to the left rail of all five frontend pages, with the transparent mark displayed directly on the page background in both themes and at mobile widths (`ADR-025`).
- Prepared a transparent PNG from the supplied image. This is a web presentation asset; an official vector or transparent master should replace it before final brand approval.

### Changed — 2026-12-16 (Navy companion theme)

- Updated both light and dark site palettes to restrained navy tones while retaining the split-grid layout and existing theme switch (`ADR-024`).
- Added a local Desktop shortcut to the repository's one-click frontend launcher; the shortcut itself is machine-specific and not committed.

### Clarified — 2026-12-16 (BT5106 before/after lecture versions)

- Compared the Project 1 and Tree/Quiz 1 before/after PDF pairs, recorded their meaningful additions and removals in the Day 1 source analysis, and made the benchmark and validation-selection lessons explicit on the frontend.

### Added — 2026-12-16 (BT5106 machine-learning context)

- Analyzed the 15 PDFs in the external BT5106 folder and added a page-referenced Day 1 source analysis covering data, business loss, model structure, constraints, validation, tree ensembles, classification, and interpretability. Kept the original PDFs outside GitHub and flagged the image-based quiz for visual review.
- Mapped the sequence to Day 1 modules, Practicals 1–3, and Day 2 decision bridges; added a provisional synthetic batch-quality Practical 3 design and updated the web companion's ML narrative.
- Updated the academic-resource index, deliverables tracker, and Practical 3 source/data dependencies.

### Fixed — 2026-12-16 (Frontend viewport and responsive layout)

- Removed the narrow body max-width that left the outer browser viewport on the default background instead of the workshop color.
- Made the document and frontend surface fill the viewport while retaining a readable centered split-grid content width.
- Added shrink and wrapping rules to schedule links so long titles and timing metadata do not clip at responsive breakpoints.

### Added — 2026-12-16 (Antigravity & OpenAI Codex Cross-Agent Portability)

- Added [`AGENT_INTEROPERABILITY.md`](AGENT_INTEROPERABILITY.md) establishing the shared repo-state-over-chat-state architecture, authority precedence, cross-OS rules, UI/voice contract, and handoff checklist across Antigravity, OpenAI Codex, and Claude Code.
- Linked `AGENT_INTEROPERABILITY.md` into `AGENTS.md`, `CLAUDE.md`, and `PROJECT_HANDOFF.md`, and extended `.gitattributes` to normalize `.html`, `.css`, `.js`, and `.json` line endings across Windows and Linux agent containers.
- Added dependency-free cross-platform `scripts/verify_all.py` so Linux/macOS Codex environments and Windows Antigravity environments run identical SHA-256, secret-scan, Python lab, and `site/` HTML/DOM/schedule checks (`ADR-022`).

### Added — 2026-12-15 (Workshop Plan, Gap Audit & Multipage Web Companion)

- Drafted the comprehensive two-day workshop plan and nine-point gap analysis (`00_project_management/workshop_plan_and_gap_analysis.md`) aligned with the Master Brief, QUANTRISK, and BT5101 computation rules.
- Built a zero-backend, deployable multipage web companion (`site/index.html`, `site/day1.html`, `site/day2.html`, `site/labs.html`, `site/gaps.html`) designed around a monochrome `1fr / 3fr` split-grid and dashed-leader aesthetic inspired by `tercek.me`, written in direct first-person instructor prose with a standards-compliant ISO/IEC 18004 client-side QR Code SVG generator.
- Implemented four browser-executed mathematical simulators (`site/assets/simulators.js`) covering train-vs-holdout polynomial generalization, payoff-optimal classification thresholding, 3×3 sliding convolution, scaled dot-product self-attention, constrained QUANTRISK enterprise capital allocation with solver feasibility and FX hedging, and BT5101 causal demand, constrained pricing, operational WTA, and bilateral ZOPA.
- Recorded `ADR-021` and updated `deliverables_tracker.md` (`D01`, `D02`, `D07`, `D34`).

### Added — 2026-12-15

- Added separate public GitHub navigation links and sparse-checkout instructions for the Quantitative Risk Management and Managerial Economics reference collections.
- Added complete lecture-by-lecture Markdown analyses for all 11 QUANTRISK and 10 BT5101 core lecture decks.
- Added supporting-material registers covering every substantive file in both source folders, including notebooks, assignments, cases, datasets, spreadsheets, saved portfolio outputs, and serialized-model safety handling.
- Linked the detailed references into the academic intake, handoff guide, verification script, decisions, dependencies, and deliverables tracker.
- Added a complete, self-contained project handoff guide for transfer to another laptop.
- Added external-source inventory, rights/confidentiality controls, and a two-laptop transfer checklist.
- Added a PowerShell verification script that checks repository controls, master-brief integrity, optional source-folder completeness, and common tracked-secret filenames.
- Recorded GitHub portability, source-material handling, and the endogeneity-versus-causality distinction in the project controls.
- Added line-ending controls for consistent cross-machine Git behavior.
- Published the complete portable baseline to the GitHub repository's `main` branch.

### Added — 2026-12-10

- Preserved the complete master project brief.
- Initialized repository guidance for Codex and Claude Code.
- Added the Phase 0 roadmap, baseline curriculum and schedule, deliverables tracker, risk register, decision log, dependency register, and academic-resource intake guide.
- Analyzed the complete QUANTRISK source set and established it as the methodological authority for the portfolio and quantitative-risk workstream.
- Added the enterprise capital-allocation adaptation covering inventory, capex, bank/liquid reinvestment, robust optimization, downside risk, and targeted hedging.
- Updated the Day 2 curriculum, schedule, decisions, dependencies, and risks; stock options are no longer a primary investment vehicle.
- Analyzed the BT5101 managerial-economics lecture sequence and established it as the methodological authority for Practical 5.
- Added source-backed computation rules for inverse/direct demand, elasticity, causal identification, MR/MC pricing, WTP, surplus, operational WTA, and bilateral ZOPA.
- Added guardrails against endogenous-price claims, individual-WTP inference from aggregate demand, and mismatched WTP/WTA calculations.
