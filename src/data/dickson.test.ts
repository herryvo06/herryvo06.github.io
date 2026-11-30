import dickson from "./dickson.json";

const f = (x: number) => x ** 4 - 3 * x ** 2 + 1;
const PHI = (1 + Math.sqrt(5)) / 2;

describe("dickson.json (DESIGN.md 8.8)", () => {
  it("holds the four roots of D4,1(x) = x^4 - 3x^2 + 1", () => {
    expect(dickson.polynomial).toBe("x^4 - 3x^2 + 1");
    expect(dickson.roots).toHaveLength(4);
    for (const r of dickson.roots) expect(Math.abs(f(r))).toBeLessThan(1e-9);
  });

  it("pairs each root with its reciprocal", () => {
    expect(dickson.pairs).toHaveLength(2);
    for (const [a, b] of dickson.pairs) expect(a * b).toBeCloseTo(1, 9);
  });

  it("finds the golden ratio: roots are ±phi and ±1/phi", () => {
    const expected = [-PHI, -1 / PHI, 1 / PHI, PHI];
    dickson.roots.forEach((r, i) => expect(r).toBeCloseTo(expected[i], 12));
  });
});
