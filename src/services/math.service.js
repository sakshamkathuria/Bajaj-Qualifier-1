export const fibonacci = (n) => {
  if (!Number.isInteger(n) || n < 0)
    throw new Error("Invalid fibonacci input");

  let res = [], a = 0, b = 1;
  for (let i = 0; i < n; i++) {
    res.push(a);
    [a, b] = [b, a + b];
  }
  return res;
};

export const primes = (arr) => {
  if (!Array.isArray(arr))
    throw new Error("Invalid prime input");

  const isPrime = (n) => {
    if (n < 2) return false;
    for (let i = 2; i * i <= n; i++)
      if (n % i === 0) return false;
    return true;
  };

  return arr.filter(isPrime);
};

const gcd = (a, b) => (b === 0 ? a : gcd(b, a % b));
export const hcf = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0)
    throw new Error("Invalid hcf input");
  return arr.reduce((a, b) => gcd(a, b));
};

export const lcm = (arr) => {
  if (!Array.isArray(arr) || arr.length === 0)
    throw new Error("Invalid lcm input");

  const lcmTwo = (a, b) => (a * b) / gcd(a, b);
  return arr.reduce((a, b) => lcmTwo(a, b));
};
