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
