import { analyzeArray } from "./analyzeArray.js";

describe("take an array of numbers and returns a object", function () {
  test("The Odin Project object example", function () {
    const topArray = [1, 8, 3, 4, 2, 6];
    expect(analyzeArray(topArray)).toEqual({
      average: 4,
      min: 1,
      max: 8,
      length: 6,
    });
  });

  test("odd numbers until 10", function () {
    const oddNumbersUntil10 = [1, 3, 5, 7, 9];
    expect(analyzeArray(oddNumbersUntil10)).toEqual({
      average: 5,
      min: 1,
      max: 9,
      length: 5,
    });
  });

  test("even numbers until 10", function () {
    const evenNumbersUntil10 = [2, 4, 6, 8, 10];
    expect(analyzeArray(evenNumbersUntil10)).toEqual({
      average: 6,
      min: 2,
      max: 10,
      length: 5,
    });
  });

  test("decimal numbers", function () {
    const decimalsArray = [1.5, 2.5, 3.0];
    expect(analyzeArray(decimalsArray)).toEqual({
      average: 2.3333333333333335,
      min: 1.5,
      max: 3.0,
      length: 3,
    });
  });

  test("duplicated numbers", function () {
    const duplicatedArray = [2, 2, 5, 5, 7, 9];
    expect(analyzeArray(duplicatedArray)).toEqual({
      average: 5,
      min: 2,
      max: 9,
      length: 6,
    });
  });
});
