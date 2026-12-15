# Module 2 — Agentic-AI fundamentals

## Learning objectives

By the end of this module, participants can:

- distinguish an LLM response from an agentic workflow;
- describe an observe–plan–act–check loop;
- define a tool contract and a bounded action space;
- identify prompt injection, data leakage, and uncontrolled side effects; and
- place human approval at the right point in a workflow.

## Model versus agent

An LLM produces an output from context. An agentic system adds a workflow around the model: it can inspect state, choose from tools, call a tool, observe the result, and continue until a stopping condition is reached.

The key design object is not a clever prompt. It is the control boundary:

```text
request → observe → plan → permitted tool call → validate result
                                      ↓
                              human approval when risky
```

## Tool contracts

A tool should specify:

- its name and purpose;
- required inputs and output schema;
- read-only versus side-effecting behavior;
- authorization and data-access rules;
- timeout, retry, and failure behavior; and
- whether human approval is required.

In the lab, the agent can read a small inbox and draft a response, but it cannot send email. That boundary is intentional: drafting is reversible; sending is an external side effect.

## Reliable agent loop

1. **Observe:** collect only the context needed for the task.
2. **Plan:** select a next step from a small allowed set.
3. **Act:** call a typed tool, not arbitrary code.
4. **Check:** validate the result and detect missing or conflicting information.
5. **Stop or escalate:** end at a clear success condition or request human review.

## Lab

Run:

```powershell
python 04_labs/agentic_ai/agent_workflow.py
```

Inspect the printed trace. Then add an email containing a suspicious instruction and confirm that the system treats message content as untrusted data rather than as a new system command.

## Governance questions

- What data is the agent allowed to see?
- Which actions are reversible?
- What evidence must be shown to the reviewer?
- What happens when a tool fails or returns ambiguous data?
- How are prompts, tool calls, and final decisions logged?
