# Learner-facing workshop

This is the practical teaching layer of the repository. It turns the original project brief and academic analyses into a sequence participants can follow during the workshop.

## The learning arc

| Stage | Question | Evidence of learning |
|---|---|---|
| 1. Frame | What decision are we trying to improve? | A target, inputs, constraints, and success metric |
| 2. Learn | How does a model turn examples into predictions? | A fitted model and an error measure |
| 3. Validate | Why should we trust the result? | Holdout evaluation, leakage checks, and limitations |
| 4. Act | How can software use a model or tool safely? | A bounded workflow with explicit tool calls |
| 5. Govern | When must a human review or stop the system? | A risk register and approval boundary |

## Modules

1. [Machine-learning fundamentals](module_01_ml_fundamentals.md) — problem framing, features, targets, training, loss, generalization, and evaluation.
2. [Agentic-AI fundamentals](module_02_agentic_ai_fundamentals.md) — model versus agent, observe-plan-act loops, tools, state, guardrails, and human review.

The broader Day 1 and Day 2 topics remain documented in [`00_project_management/curriculum.md`](../00_project_management/curriculum.md) and [`00_project_management/master_project_brief.md`](../00_project_management/master_project_brief.md). These two modules are the minimum coherent path for a fundamentals workshop.
