import { caesarCipher } from "./caesarCipher.js";

describe("takes a string and a shift factor and return the shifted string", function () {
  test("encrypt 'cool' with a shift factor of 2 ", function () {
    expect(caesarCipher("cool", 2)).toEqual("eqqn");
  });

  test("allow alphabet wrapping", function () {
    expect(caesarCipher("xyz", 3)).toEqual("abc");
  });

  test("encrypting case preservation", function () {
    expect(caesarCipher("HeLLo", 3)).toEqual("KhOOr");
  });

  test("keep punctuation, spaces and no alphabetical characters", function () {
    expect(caesarCipher("Hello, World!", 3)).toEqual("Khoor, Zruog!");
  });

  test("additional test", function () {
    expect(caesarCipher("-Palmeiras-", 3)).toEqual("-Sdophludv-");
  });
});
