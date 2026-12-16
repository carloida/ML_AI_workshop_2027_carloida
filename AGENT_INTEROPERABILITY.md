# Cross-Agent Interoperability Guide (Antigravity, OpenAI Codex & Claude Code)

Status: **Active — Binding across all AI coding environments**  
Applies to: **Google Antigravity**, **OpenAI Codex (CLI, IDE & Cloud)**, **Claude Code**, and human contributors.

---

## 1. Core Principle: Repo-State Over Chat-State

Different AI coding tools store conversation memory, scratchpads, and artifacts in private tool-specific locations (for example, Antigravity's `~/.gemini/antigravity/brain/<id>` or Codex's cloud session state). **Another agent cannot see your previous agent's chat window.**

To make switching between Antigravity and Codex seamless:

1. **If it matters, it must live in the repository.** Never leave an architectural decision, scope change, gap audit, or status update solely inside a chat reply or tool-private artifact folder.
2. **One shared instruction tree.** Both Antigravity and OpenAI Codex natively auto-discover root [`AGENTS.md`](AGENTS.md) (and `.agents/skills/*/SKILL.md` if skills are added later). Claude Code reads [`CLAUDE.md`](CLAUDE.md), which delegates directly to `AGENTS.md` and this file.
3. **No conflicting tool-only rule files.** Do not create a separate `GEMINI.md`, `.cursorrules`, or private prompt override that contradicts `AGENTS.md`. Put shared rules in `AGENTS.md` and detailed cross-agent mechanics here.

---

## 2. Authority Order & Immutable Files

Every agent must resolve conflicts using this exact precedence order:

1. [`00_project_management/master_project_brief.md`](00_project_management/master_project_brief.md) — **IMMUTABLE** original requirements baseline.  
   *Critical:* Never edit, re-wrap, or alter line endings of `master_project_brief.md`; verification checks enforce its exact SHA-256 hash (`564AD76CD90047AB07F7D8B53927AFB5C0B4AA1F8CDC08F37FE8C322D9981B27`).
2. [`00_project_management/decision_log.md`](00_project_management/decision_log.md) — Accepted Architecture Decision Records (`ADR-001` onward) that refine or supersede provisional parts of the brief.
3. [`01_academic_resources/foundations_of_business_analytics/source_analysis.md`](01_academic_resources/foundations_of_business_analytics/source_analysis.md) for Day 1 supervised ML, plus [`01_academic_resources/quantitative_risk_management/source_analysis.md`](01_academic_resources/quantitative_risk_management/source_analysis.md) and [`01_academic_resources/managerial_economics/source_analysis.md`](01_academic_resources/managerial_economics/source_analysis.md) for Day 2 (`QUANTRISK` and `BT5101`).
4. [`00_project_management/workshop_plan_and_gap_analysis.md`](00_project_management/workshop_plan_and_gap_analysis.md), `curriculum.md`, `workshop_schedule.md`, `project_roadmap.md`, `deliverables_tracker.md`, `risk_register.md`, and `dependencies.md`.
5. Implementation directories: [`site/`](site/README.md), [`03_workshop/`](03_workshop/README.md), and [`04_labs/`](04_labs/README.md).

---

## 3. Cross-Platform & Toolchain Portability Rules

Antigravity on the primary workstation runs **Windows PowerShell 5.1**, while OpenAI Codex Cloud runs **Ubuntu Linux (`bash`)** and Codex CLI / Claude Code may run on Windows, WSL, or macOS. Follow these rules so nothing breaks across environments:

- **Standard Python 3.11+ for logic and checks:** Write all scripts, labs, synthetic data generators, and test runners using `pathlib.Path` and explicit `encoding="utf-8"`. Avoid OS-specific hardcoded paths (`C:\...` or `/home/...`) inside committed code.
- **Cross-platform verification command:** Run `python scripts/verify_all.py` in **any** environment (Linux, macOS, or Windows). On Windows, also run `powershell -ExecutionPolicy Bypass -File scripts/verify_handoff.ps1` and `powershell -ExecutionPolicy Bypass -File scripts/verify_workshop.ps1` when modifying handoff or lab files.
- **Zero-build static web companion (`site/`):** Keep `site/` pure vanilla HTML, CSS, and client-side JS with zero npm/bundler build step and zero external CDN runtime dependencies. Any agent can serve it locally with `python -m http.server 8080 --directory site`, and the folder deploys as-is to GitHub Pages, Cloudflare Pages, Netlify, or Vercel.
- **Line-ending stability:** Respect [`.gitattributes`](.gitattributes) (`LF` for `.md`, `.py`, `.html`, `.css`, `.js`, `.json`, `.ipynb`; `CRLF` for `.ps1`) so cross-OS commits never create noisy diffs or hash mismatches.

---

## 4. UI, Voice & Methodological Contract (Preventing Agent Drift)

When editing learner-facing prose or the web companion (`site/`), every agent must preserve both the design language and the methodological guardrails:

### 4.1. Visual Aesthetic (`site/`)
- **Navy `tercek.me`-inspired split-grid:** Keep the `1fr / 2.8fr` asymmetric layout (`.split-grid`), left-rail headings, dashed-leader index rows (`.leader-list` / `.leader-dash`), generous margins, and restrained light/dark navy palettes (`#f3f7fc` / `#081a30` backgrounds with muted body text; `ADR-024`).
- **Zero dashboard clutter:** Do not introduce sticky navbars, colored pill badges, KPI stat-box grids, accordions, or rainbow charts. Interactive charts in `site/labs.html` remain crisp `currentColor` SVGs with minimal `2px` hairline sliders.

### 4.2. Author Voice
- Write workshop explanations in **Carlo's first-person voice**: casual, grounded, straightforward, and technically sharp (drawing naturally on chemical engineering, Six Sigma process work, and NUS Business Analytics).
- Weave *what a method is, why it matters, how the math works, when to use it, where teams get burned, and the real operational use case* into readable prose rather than robotic template boxes.

### 4.3. Non-Negotiable Technical Guardrails
- **Machine learning:** Fit preprocessors and models on training splits only; use chronological splits on time-ordered processes; use asymmetric cost-based cutoffs rather than raw accuracy on imbalanced events; never overstate black-box superiority or causal meaning of SHAP.
- **Agentic AI:** Treat external content (emails, documents) as untrusted data; keep tools typed and least-privilege; require human approval for external side effects.
- **Capital allocation & hedging (`QUANTRISK`):** Frame Practical 4 around allocating corporate retained earnings across inventory, capex, working capital, and liquid reserves (**stock options are excluded as a primary investment vehicle**, `ADR-010`/`ADR-011`). Enforce out-of-sample holdout evaluation without look-ahead bias, covariance shrinkage, liquidity safety cushions, Expected Shortfall, and explicit solver feasibility reporting (`ADR-012`).
- **Demand, pricing & negotiation (`BT5101`):** Distinguish descriptive, predictive, and causal demand claims; teach **endogeneity as a statistical threat to causal price identification, not a synonym for causality** (`ADR-019`). Never infer a named customer's WTP from an aggregate demand curve (`ADR-015`). Operationalize seller walk-away floor as `WTA = incremental cash cost + opportunity cost + contract risk/constraint cost` (`ADR-014`); report `No positive ZOPA` whenever `WTP < WTA` rather than splitting the difference.

---

## 5. Handoff Protocol Between Antigravity and Codex

### Starting a Session (Any Agent)
1. Check `git status --short` and recent [`CHANGELOG.md`](CHANGELOG.md) entries to see what the previous agent completed.
2. Read [`AGENTS.md`](AGENTS.md), [`00_project_management/deliverables_tracker.md`](00_project_management/deliverables_tracker.md), and [`00_project_management/decision_log.md`](00_project_management/decision_log.md).
3. Run `python scripts/verify_all.py` to confirm a green baseline before editing.

### Ending a Session (Before Switching Agents)
1. Update [`CHANGELOG.md`](CHANGELOG.md), [`00_project_management/deliverables_tracker.md`](00_project_management/deliverables_tracker.md), and (if a design or methodological choice was made) [`00_project_management/decision_log.md`](00_project_management/decision_log.md).
2. Run `python scripts/verify_all.py` and fix any broken links, missing files, math regressions, or secret-scan warnings.
3. **Avoid concurrent edits on the same files:**
   - *Sequential workflow (simplest):* Finish and commit a clean slice on `main` before switching from Antigravity to Codex (or vice versa).
   - *Parallel workflow:* Assign disjoint workstreams on separate branches (`agy/<workstream>` vs. `codex/<workstream>`), e.g., Codex building a standalone Python lab package under `04_labs/` while Antigravity refines `site/` or storyboards, then merge after `python scripts/verify_all.py` passes.
