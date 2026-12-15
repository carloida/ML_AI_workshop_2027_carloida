# Laptop Transfer Checklist

## Before leaving the original laptop

- [x] Preserve the complete master brief in the repository.
- [x] Preserve the accepted decisions, curriculum, schedule, roadmap, dependencies, risks, and deliverables tracker.
- [x] Preserve the QUANTRISK and BT5101 analyses.
- [x] Document all previously supplied user directions and methodological boundaries.
- [x] Add a portable restart guide and validation script.
- [x] Confirm the GitHub push completed successfully.
- [x] Confirm the remote `main` branch contains the handoff commit.
- [ ] Copy the two original academic source folders through an authorized private channel if source-level access is required later.
- [ ] Copy any uncommitted private enterprise data separately; do not put it in GitHub.
- [ ] Preserve any local `.env` values through an approved secrets manager, not a file transfer or commit.

## On the next laptop

- [ ] Install Git and PowerShell.
- [ ] Clone `https://github.com/carloida/ML_AI_workshop_2027_carloida.git`.
- [ ] Run `scripts/verify_handoff.ps1` from the repository root.
- [ ] Read `PROJECT_HANDOFF.md` and `AGENTS.md`.
- [ ] Review the master brief and all Phase 0 control documents.
- [ ] Transfer the original QUANTRISK and BT5101 folders separately if needed.
- [ ] Run the verifier again with the new external-source paths.
- [ ] Configure local secrets from `.env.example`; never commit `.env`.
- [ ] Confirm Git identity and repository access.
- [ ] Resolve or explicitly defer the Phase 0 dependencies before major implementation.
- [ ] Create a `codex/...` branch for the next implementation workstream.

## Recovery if the original academic folders are unavailable

Continue using the committed source analyses. Do not recreate or guess lecture content. Mark any source-specific claim that cannot be reverified as pending, and reacquire the originals from an authorized owner before publishing lecture-derived figures or direct quotations.
