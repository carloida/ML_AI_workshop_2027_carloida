# Repository Instructions for AI Development Agents

## Mission

Build the workshop progressively from the master brief. Optimize for technical correctness, instructional clarity, reproducibility, and realistic completion within a two-day delivery format.

## Required workflow

1. Read `00_project_management/master_project_brief.md` and relevant project-control documents before changing a workstream.
2. Work in the current roadmap phase unless the user explicitly reprioritizes.
3. Reuse existing artifacts and decisions; do not discard prior work without a documented reason.
4. Add only directories that contain useful files.
5. Update `CHANGELOG.md`, the deliverables tracker, and relevant decisions or risks when a material deliverable changes.
6. Validate code, calculations, charts, and generated files proportionately to their risk.

## Content standards

- Explain what a method is, why it matters, how it works, when it applies, its limitations, and a relevant business use.
- Distinguish facts, assumptions, examples, and provisional design choices.
- Avoid overstating model accuracy, causality, interpretability, autonomy, or production readiness.
- Prevent data leakage and look-ahead bias in machine-learning and backtesting work.
- Report solver status and constraint feasibility in optimization work.
- Do not infer individual WTP or WTA from aggregate demand unless methodologically justified.
- Use editable presentation elements where practical and verify rendered slides before delivery.

## Security and data handling

Never commit secrets, tokens, credentials, confidential enterprise data, private emails, or personally identifiable information. Use `.env.example`, synthetic fixtures, and clearly labeled sanitized datasets. All destructive or outbound actions require explicit authorization.

## Definition of done

A deliverable is done only when its source is present, instructions are usable, required tests or checks pass, known limitations are documented, and its tracker status reflects reality.
