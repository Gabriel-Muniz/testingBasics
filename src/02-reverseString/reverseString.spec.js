import { reverseString } from "./reverseString.js";

describe("takes a string and return it reversed", function () {
  test("reverse single word", function () {
    expect(reverseString("palmeiras")).toEqual("sariemlap");
  });

  test("reverse a phrase", function () {
    expect(reverseString("Quando surge o alviverde imponente")).toEqual(
      "etnenopmi edrevivla o egrus odnauQ",
    );
  });
});
