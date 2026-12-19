const expr = document.querySelector(".expr");
const result = document.querySelector(".result");
const keys = document.querySelectorAll(".keys");

let degree = false;
let ans = 0;

const toRadians = () => (degree ? Math.PI / 180 : 1);

function factorial(n) {
  if (n < 0 || !Number.isInteger(n) || n > 170) return NaN;
  let total = 1;
  for (let i = 2; i <= n; i++) total *= i;
  return total;
}
