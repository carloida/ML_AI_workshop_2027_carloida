"""Small, inspectable linear-regression lab for the workshop."""

from __future__ import annotations

import random
from typing import Iterable


SEED = 7
NOISE = 1.5
LEARNING_RATE = 0.01
EPOCHS = 1_500


def mean_squared_error(actual: Iterable[float], predicted: Iterable[float]) -> float:
    pairs = list(zip(actual, predicted))
    return sum((y - y_hat) ** 2 for y, y_hat in pairs) / len(pairs)


def fit_gradient_descent(x_values: list[float], y_values: list[float]) -> tuple[float, float]:
    weight, bias = 0.0, 0.0
    n = len(x_values)
    for _ in range(EPOCHS):
        predictions = [weight * x + bias for x in x_values]
        weight_gradient = (-2 / n) * sum(x * (y - y_hat) for x, y, y_hat in zip(x_values, y_values, predictions))
        bias_gradient = (-2 / n) * sum(y - y_hat for y, y_hat in zip(y_values, predictions))
        weight -= LEARNING_RATE * weight_gradient
        bias -= LEARNING_RATE * bias_gradient
    return weight, bias


def main() -> None:
    rng = random.Random(SEED)
    x_values = [float(i) for i in range(1, 21)]
    y_values = [4.0 + 2.5 * x + rng.gauss(0, NOISE) for x in x_values]
    split = 14
    x_train, x_test = x_values[:split], x_values[split:]
    y_train, y_test = y_values[:split], y_values[split:]

    weight, bias = fit_gradient_descent(x_train, y_train)
    train_predictions = [weight * x + bias for x in x_train]
    test_predictions = [weight * x + bias for x in x_test]

    print("ML fundamentals: linear regression")
    print(f"Learned model: y_hat = {weight:.3f}x + {bias:.3f}")
    print(f"Training MSE:   {mean_squared_error(y_train, train_predictions):.3f}")
    print(f"Holdout MSE:    {mean_squared_error(y_test, test_predictions):.3f}")
    print("\nHoldout observations:")
    for x, y, y_hat in zip(x_test, y_test, test_predictions):
        print(f"  x={x:4.1f} actual={y:6.2f} predicted={y_hat:6.2f} residual={y-y_hat:6.2f}")


if __name__ == "__main__":
    main()
