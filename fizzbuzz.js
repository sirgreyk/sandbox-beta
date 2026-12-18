/**
 * Returns the FizzBuzz word for a single number.
 * @param {number} n
 * @returns {string}
 */
function fizzbuzz(n) {
  if (n % 15 === 0) return "FizzBuzz";
  if (n % 5 === 0) return "Buzz";
  if (n % 3 === 0) return "Fizz";
  return String(n);
}

/**
 * Generates FizzBuzz output for 1..limit.
 * @param {number} [limit=100]
 */
function* sequence(limit = 100) {
  for (let i = 1; i <= limit; i++) yield fizzbuzz(i);
}

module.exports = { fizzbuzz, sequence };

if (require.main === module) {
  const limit = Number(process.argv[2]) || 100;
  for (const line of sequence(limit)) console.log(line);
}
