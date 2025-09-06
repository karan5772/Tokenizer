// Custom token mapping (edit as needed)
const tokenMap = {
  hello: "01",
  Hello: "02",
  Hii: "03",
  a: "001",
  b: "002",
  c: "003",
  d: "004",
  e: "005",
  f: "006",
  g: "007",
  h: "008",
  i: "009",
  j: "010",
  k: "011",
  l: "012",
  m: "013",
  n: "014",
  o: "015",
  p: "016",
  q: "017",
  r: "018",
  s: "019",
  t: "020",
  u: "021",
  v: "022",
  w: "023",
  x: "024",
  y: "025",
  z: "026",
  " ": "099",
  ".": "098",
  ",": "097",
  "!": "096",
  "?": "095",
};

// Reverse mapping for detokenization
tokenMap._reverse = Object.fromEntries(
  Object.entries(tokenMap).map(([k, v]) => [v, k])
);

function tokenize(text) {
  // Sort keys by length descending for longest match first
  const keys = Object.keys(tokenMap)
    .filter((k) => k !== "_reverse")
    .sort((a, b) => b.length - a.length);
  let result = [];
  let i = 0;
  while (i < text.length) {
    let matched = false;
    for (const key of keys) {
      if (text.slice(i, i + key.length) === key) {
        result.push(tokenMap[key]);
        i += key.length;
        matched = true;
        break;
      }
    }
    if (!matched) {
      // If no match, keep the character as is
      result.push(text[i]);
      i++;
    }
  }
  return result.join(" ");
}

function detokenize(tokenStr) {
  return tokenStr
    .split(/\s+/)
    .map((token) => tokenMap._reverse[token] || token)
    .join("");
}

function updateOutputs() {
  const input = document.getElementById("inputText").value;
  const tokenized = tokenize(input);
  document.getElementById("tokenizedOutput").textContent = tokenized;
  document.getElementById("detokenizedOutput").textContent =
    detokenize(tokenized);
}

document.getElementById("inputText").addEventListener("input", updateOutputs);
