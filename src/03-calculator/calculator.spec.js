import { calculator } from "./calculator.js";

describe("takes two numbers and return the correct calculation", function () {
  test("add two numbers", function () {
    expect(calculator.add(12, 3)).toBe(15);
  });

  test("subtract two numbers", function () {
    expect(calculator.subtract(12, 3)).toBe(9);
  });
  test("divide two numbers", function () {
    expect(calculator.divide(12, 3)).toBe(4);
  });
  test("multiply two numbers", function () {
    expect(calculator.multiply(12, 3)).toBe(36);
  });
});
