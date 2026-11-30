import { fractionalIndex, iconPosition, pickActive, poseFor } from "./scroll";

const tops = [0, 800, 1800, 2800, 3800, 4800, 6000];

describe("scroll helpers", () => {
  it("picks the section whose top has passed the offset line", () => {
    expect(pickActive(tops, 0, 300)).toBe(0);
    expect(pickActive(tops, 600, 300)).toBe(1);
    expect(pickActive(tops, 5800, 300)).toBe(6);
  });

  it("interpolates between section tops", () => {
    expect(fractionalIndex(tops, -20)).toBe(0);
    expect(fractionalIndex(tops, 800)).toBe(1);
    expect(fractionalIndex(tops, 1300)).toBeCloseTo(1.5);
    expect(fractionalIndex(tops, 9000)).toBe(6);
    expect(fractionalIndex([], 100)).toBe(0);
  });

  it("slides the icon down the line, then back up at Contact", () => {
    expect(iconPosition(0, 7)).toBe(0);
    expect(iconPosition(3, 7)).toBeCloseTo(0.5);
    expect(iconPosition(5, 7)).toBeCloseTo(5 / 6);
    expect(iconPosition(5.5, 7)).toBeCloseTo(5 / 12);
    expect(iconPosition(6, 7)).toBe(0);
  });

  it("switches pose by layer", () => {
    expect(poseFor(0, 7)).toBe("perched");
    expect(poseFor(1, 7)).toBe("swim");
    expect(poseFor(4, 7)).toBe("swim");
    expect(poseFor(5, 7)).toBe("holding");
    expect(poseFor(6, 7)).toBe("perched");
  });
});
