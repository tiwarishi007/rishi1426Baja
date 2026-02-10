exports.generateFibonacci = (n) => {
  const res = [];
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    res.push(a);
    [a, b] = [b, a + b];
  }
  return res;
};

const isPrime = (n) => {
  if (n < 2) return false;
  for (let i = 2; i * i <= n; i++)
    if (n % i === 0) return false;
  return true;
};

exports.filterPrimes = (arr) => arr.filter(isPrime);

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
const lcm = (a, b) => (a * b) / gcd(a, b);

exports.calculateLCM = (arr) =>
  arr.reduce((acc, val) => lcm(acc, val));

exports.calculateHCF = (arr) =>
  arr.reduce((acc, val) => gcd(acc, val));
