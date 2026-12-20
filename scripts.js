const expr = document.querySelector(".expr");
const result = document.querySelector(".result");
const keys = document.querySelector(".keys");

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

function calculate() {
  let text = expr.value.toLowerCase().replace(/π/g, "pi").trim();
  if (text === "") return;

  while (text.split("(").length > text.split(")").length) text += ")";

  try {
    const names = allowedNames();
    const words = text.match(/[a-z]+/g) || [];
    if (/[^0-9a-z+\-*\/^().!\s]/.test(text))
      throw Error("Invalid characters in expression");

    for (const word of words) {
      if (!Object.hasOwn(names, word)) throw Error("Unknown word: " + word);
    }

    const js = text
      .replace(/(\d+)!/g, "fact($1)")
      .replace(/(^|[(*\/+-])-(?=[\d.a-z(])/g, "$1(-1)*")
      .replace(/\^/g, "**")
      .replace(/(\d|\)|\b(?:pi|e|ans)\b)\s*(?=[a-z(])/g, "$1*");

    const value = new Function(...Object.keys(names), "return " + js)(
      ...Object.values(names),
    );

    if (typeof value !== "number" || !isFinite(value))
      throw Error("Math Error");
    ans = Math.abs(value) < 1e-14 ? 0 : +value.toPrecision(12);
    showResult(ans);
  } catch (err) {
    showResult(
      err.name === "Error" ? err.message : "Check the expression",
      true,
    );
  }
}

function showResult(text, isError = false) {
  result.textContent = text;
  result.classList.toggle("error", isError);
}

keys.addEventListener("mousedown", (e) => e.preventDefault());

keys.addEventListener("click", (e) => {
  const key = e.target.value;
  if (!key) return;

  if (key === "AC") {
    expr.value = "";
    showResult(0);
  } else if (key === "DEL") {
    const start = expr.selectionStart,
      end = expr.selectionEnd;
    if (start === end && start > 0)
      expr.setRangeText("", start - 1, start, "end");
    else expr.setRangeText("", start, end, "end");
  } else if (key === "MODE") {
    degree = !degree;
    e.target.textContent = degree ? "Deg" : "Rad";
  } else if (key === "=") {
    calculate();
  } else {
    expr.setRangeText(key, expr.selectionStart, expr.selectionEnd, "end");
  }
  expr.focus();
});

expr.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    calculate();
  }
});
