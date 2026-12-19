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

function allowedNames() {
  return {
    sin: (x) => Math.sin(x * toRadians()),
    cos: (x) => Math.cos(x * toRadians()),
    tan: (x) => Math.tan(x * toRadians()),
    asin: (x) => Math.asin(x) / toRadians(),
    acos: (x) => Math.acos(x) / toRadians(),
    atan: (x) => Math.atan(x) / toRadians(),
    sinh: Math.sinh,
    cosh: Math.cosh,
    ln: Math.log,
    log: Math.log10,
    sqrt: Math.sqrt,
    exp: Math.exp,
    abs: Math.abs,
    fact: factorial,
    pi: Math.PI,
    e: Math.E,
    ans: ans,
  };
}
