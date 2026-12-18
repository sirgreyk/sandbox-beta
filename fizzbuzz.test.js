const { fizzbuzz, sequence } = require("./fizzbuzz");

describe("fizzbuzz", () => {
  test.each([
    [1, "1"],
    [3, "Fizz"],
    [5, "Buzz"],
    [15, "FizzBuzz"],
    [98, "98"],
  ])("fizzbuzz(%i) -> %s", (n, expected) => {
    expect(fizzbuzz(n)).toBe(expected);
  });

  test("sequence respects limit", () => {
    expect([...sequence(5)]).toEqual(["1", "2", "Fizz", "4", "Buzz"]);
  });
});
