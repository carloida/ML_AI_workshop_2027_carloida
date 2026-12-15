# Applied AI, Business Analytics and Decision Science Workshop

Development repository for a rigorous, accessible two-day corporate workshop spanning applied AI, machine learning, intelligent automation, mathematical optimization, portfolio and hedging analytics, managerial economics, and commercial decision science.

## Current status

The project is in **Phase 0 — Discovery and foundation**. The master brief has been captured and the project-control documents have been initialized. Presentation generation, demonstrations, and practical applications have not yet started.

## Start here

1. For a new laptop or collaborator, read [`PROJECT_HANDOFF.md`](PROJECT_HANDOFF.md) first.
2. Read [`00_project_management/master_project_brief.md`](00_project_management/master_project_brief.md).
3. Review [`00_project_management/project_roadmap.md`](00_project_management/project_roadmap.md) and the next decision gate.
4. Check [`00_project_management/dependencies.md`](00_project_management/dependencies.md) before starting a workstream.
5. Record material choices in [`00_project_management/decision_log.md`](00_project_management/decision_log.md).
6. Update the deliverables tracker and changelog when work is completed.

For transfer validation, run:

```powershell
powershell -ExecutionPolicy Bypass -File scripts/verify_handoff.ps1
```

## Direct academic reference links

These public GitHub links open each academic reference collection independently:

- [Quantitative Risk Management references](https://github.com/carloida/ML_AI_workshop_2027_carloida/tree/main/01_academic_resources/quantitative_risk_management)
  - [Complete lecture analysis](https://github.com/carloida/ML_AI_workshop_2027_carloida/blob/main/01_academic_resources/quantitative_risk_management/complete_lecture_analysis.md)
  - [Supporting-materials analysis](https://github.com/carloida/ML_AI_workshop_2027_carloida/blob/main/01_academic_resources/quantitative_risk_management/supporting_materials_analysis.md)
- [Managerial Economics references](https://github.com/carloida/ML_AI_workshop_2027_carloida/tree/main/01_academic_resources/managerial_economics)
  - [Complete lecture analysis](https://github.com/carloida/ML_AI_workshop_2027_carloida/blob/main/01_academic_resources/managerial_economics/complete_lecture_analysis.md)
  - [Supporting-materials analysis](https://github.com/carloida/ML_AI_workshop_2027_carloida/blob/main/01_academic_resources/managerial_economics/supporting_materials_analysis.md)

Git clones and pulls operate on the repository as a whole. To retrieve only one directory on a new computer, use Git sparse checkout as documented in [`PROJECT_HANDOFF.md`](PROJECT_HANDOFF.md).

## Working principles

- Teach mathematical intuition, implementation, validation, and business meaning together.
- Prefer runnable, inspectable demonstrations over static claims.
- Use synthetic or sanitized data until approved enterprise data is available.
- Keep participant exercises achievable within the scheduled laboratory time.
- Separate core teaching content from optional depth and reference material.
- Never commit credentials, confidential data, private email, or proprietary material without authorization.
- Verify generated artifacts before presenting them as functional.

## Repository growth policy

Directories are created only when a workstream begins or receives a real artifact. The target architecture in the master brief remains the destination, but avoiding empty scaffolding keeps the repository navigable.

## Authoritative project records

The `00_project_management` directory is the control plane for scope, sequence, decisions, risks, dependencies, schedule, and delivery status. The master brief is the primary requirements source; later approved decisions supersede it only where explicitly recorded.
