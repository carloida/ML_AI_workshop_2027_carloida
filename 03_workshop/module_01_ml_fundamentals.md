# Module 1 — Machine-learning fundamentals

## Learning objectives

By the end of this module, participants can:

- distinguish a feature, target, prediction, and decision;
- explain training as minimizing a loss over examples;
- fit and interpret a simple regression model;
- distinguish training performance from generalization performance; and
- name at least three ways an apparently good model can mislead a business user.

## 1. Frame the problem

An ML project begins with a decision, not an algorithm. Write the problem as:

> Given **inputs available at decision time**, predict **a target** so that a person or process can make **a defined decision**, measured by **a metric** under **known constraints**.

Example: given historical order and operational information available before shipment, estimate delivery delay so a service team can prioritize interventions. The target is delay; the intervention is the decision; the metric might be mean absolute error or the percentage of high-risk orders correctly identified.

## 2. The smallest useful model

For a single numeric feature, a linear model is:

`ŷ = w·x + b`

The parameters `w` and `b` are learned from examples. A common training objective is mean squared error:

`MSE = average((y - ŷ)²)`

The model is not “learning the answer.” It is choosing parameters that reduce an explicitly defined error on the examples it was given.

## 3. Training is not proof

Separate data into a training set and a holdout test set. Fit parameters using training data only. Evaluate the final model on data it did not use for fitting.

Watch for:

- **Leakage:** an input contains information created after the decision point.
- **Overfitting:** the model memorizes training noise and performs poorly on new cases.
- **Metric mismatch:** a low average error hides expensive failures.
- **Extrapolation:** the model is used outside the range represented by training data.
- **Invalid causal language:** prediction does not prove that changing an input will change the target.

## 4. Lab

Run:

```powershell
python 04_labs/ml_fundamentals/linear_regression.py
```

Ask participants to change the learning rate, noise level, and train/test split. They should predict what will happen before running the code, then explain the observed result in business language.

## Checkpoint questions

1. Which columns would be unavailable at the moment the decision is made?
2. Why can training error decrease while test error increases?
3. Which error is more costly: a false alarm or a missed high-risk case?
4. What would you monitor after deployment?
