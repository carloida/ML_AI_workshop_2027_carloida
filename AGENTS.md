# Repository Instructions for AI Development Agents

## Mission

Build the workshop progressively from the master brief. Optimize for technical correctness, instructional clarity, reproducibility, and realistic completion within a two-day delivery format.

## Required workflow

1. Read `00_project_management/master_project_brief.md`, `AGENT_INTEROPERABILITY.md`, and relevant project-control documents before changing a workstream.
2. Work in the current roadmap phase unless the user explicitly reprioritizes.
3. Reuse existing artifacts and decisions; do not discard prior work without a documented reason. Never modify `00_project_management/master_project_brief.md` (immutable SHA-256 baseline).
4. Add only directories that contain useful files, and store all project state in repository files rather than agent-private memory so Antigravity, OpenAI Codex, and Claude Code remain 100% interchangeable.
5. Update `CHANGELOG.md`, the deliverables tracker, and relevant decisions or risks when a material deliverable changes.
6. Validate code, calculations, charts, and generated files proportionately to their risk (run `python scripts/verify_all.py` across OS environments, plus `scripts/verify_handoff.ps1` and `scripts/verify_workshop.ps1` on Windows PowerShell).

## Content standards

- Explain what a method is, why it matters, how it works, when it applies, its limitations, and a relevant business use.
- Distinguish facts, assumptions, examples, and provisional design choices.
- Avoid overstating model accuracy, causality, interpretability, autonomy, or production readiness.
- Prevent data leakage and look-ahead bias in machine-learning and backtesting work.
- Report solver status and constraint feasibility in optimization work.
- Do not infer individual WTP or WTA from aggregate demand unless methodologically justified.
- Preserve the `tercek.me`-inspired monochrome split-grid UI and casual, straightforward first-person instructor voice in `site/` (see `AGENT_INTEROPERABILITY.md` Section 4).
- Use editable presentation elements where practical and verify rendered slides before delivery.

## Security and data handling

Never commit secrets, tokens, credentials, confidential enterprise data, private emails, or personally identifiable information. Use `.env.example`, synthetic fixtures, and clearly labeled sanitized datasets. All destructive or outbound actions require explicit authorization.

## Definition of done

A deliverable is done only when its source is present, instructions are usable, required tests or checks pass, known limitations are documented, and its tracker status reflects reality.
