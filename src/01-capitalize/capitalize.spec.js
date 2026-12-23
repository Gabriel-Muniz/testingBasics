import { capitalizeString } from "./capitalize.js";

describe("Capitalize strings", function () {
  test("capitalize 'the odin project'", function () {
    expect(capitalizeString("the odin project")).toEqual("The odin project");
  });
});
