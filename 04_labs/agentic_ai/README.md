# Lab 2 — A bounded agentic workflow

This lab uses a deterministic “agent” so the control logic is visible without an API key. It classifies inbox messages, extracts a proposed action, and drafts a response. Sending is intentionally not implemented.

The important artifact is the trace: observation, decision, tool call, validation, and escalation.
