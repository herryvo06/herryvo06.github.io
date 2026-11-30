"""Compute the roots of the Dickson polynomial D_{4,1}(x) and write src/data/dickson.json.

D_{n,k}(x) = sum_{i=0}^{floor(n/2)} ((n - k*i) / (n - i)) * C(n - i, i) * (-1)^i * x^(n - 2i)
(DESIGN.md 8.6). For n = 4, k = 1 this is x^4 - 3x^2 + 1, whose roots are ±phi and ±1/phi.
The golden fish swims through these points (DESIGN.md 8.8).

Usage: python3 scripts/dickson_roots.py
"""

import json
from math import comb
from pathlib import Path

import numpy as np

N, K = 4, 1
OUT = Path(__file__).resolve().parent.parent / "src" / "data" / "dickson.json"


def dickson_coefficients(n: int, k: int) -> list[float]:
    """Coefficients of D_{n,k}, highest degree first."""
    coeffs = [0.0] * (n + 1)
    for i in range(n // 2 + 1):
        coeffs[2 * i] = (n - k * i) / (n - i) * comb(n - i, i) * (-1) ** i
    return coeffs


def main() -> None:
    coeffs = dickson_coefficients(N, K)
    roots = np.roots(coeffs)
    if np.max(np.abs(roots.imag)) > 1e-12:
        raise SystemExit("expected only real roots")
    real = sorted(float(r) for r in roots.real)
    positive = [r for r in real if r > 0]
    negative = sorted((r for r in real if r < 0), reverse=True)
    data = {
        "polynomial": "x^4 - 3x^2 + 1",
        "n": N,
        "k": K,
        "roots": real,
        "pairs": [positive, negative],
    }
    OUT.write_text(json.dumps(data, indent=2) + "\n")
    print(f"wrote {OUT.relative_to(Path.cwd()) if OUT.is_relative_to(Path.cwd()) else OUT}: {real}")


if __name__ == "__main__":
    main()
