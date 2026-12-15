# Workshop labs

These labs are intentionally small, deterministic, and dependency-light. They are teaching instruments, not production systems.

## Run the labs

From the repository root:

```powershell
python 04_labs/ml_fundamentals/linear_regression.py
python 04_labs/agentic_ai/agent_workflow.py
```

The labs use only the Python standard library. This makes the first explanation reproducible on a clean laptop. Later notebooks and applications may add the packages listed in `requirements-workshop.txt`.

## Lab design rules

- synthetic data first;
- no credentials or external API calls;
- print intermediate evidence, not only a final answer;
- make unsafe behavior visible in the exercise; and
- keep the code short enough to modify live with participants.
