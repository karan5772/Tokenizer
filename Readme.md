## Tokenizer & Detokenizer Demo

This is a small web app that visually demonstrates how a custom tokenizer and detokenizer work.

You type text, and the page shows:

- The **tokenized output** (your text converted to custom numeric tokens)
- The **detokenized output** (tokens converted back into the original text)
- A **mapping table** of all characters/words to tokens

The mapping is fully custom. Example mappings in `script.js`:

- `"hello" -> "01"`
- `"Hello" -> "02"`
- `"Hii"   -> "03"`
- `"a"     -> "001"`, `"b" -> "002"`, ...

The tokenizer supports both **word-level tokens** (like `hello`) and **character-level tokens** (like `a`, `b`, etc.), always matching the **longest possible key first**.

---

## Project Structure

- `index.html` – Main page UI (input box, outputs, mapping table)
- `style.css` – Basic styling
- `script.js` – Tokenization and detokenization logic, plus DOM wiring

---

## How the Tokenizer Works

In `script.js`:

```js
const tokenMap = {
  hello: "01",
  Hello: "02",
  Hii: "03",
  a: "001",
  // ... more mappings ...
};

// Reverse mapping for detokenization
tokenMap._reverse = Object.fromEntries(
  Object.entries(tokenMap).map(([k, v]) => [v, k])
);
```

### Tokenization

```js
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
      // No mapping: keep raw character
      result.push(text[i]);
      i++;
    }
  }

  return result.join(" ");
}
```

- `Object.keys(tokenMap)` gets all mapping keys.
- `.filter((k) => k !== "_reverse")` removes the helper reverse-map key.
- `.sort((a, b) => b.length - a.length)` ensures **longest keys are tried first** (e.g., `"hello"` before `"h"`).
- The loop walks through the input string and, at each position, tries to match the longest possible key.

### Detokenization

```js
function detokenize(tokenStr) {
  return tokenStr
    .split(/\s+/)
    .map((token) => tokenMap._reverse[token] || token)
    .join("");
}
```

- Splits the token string by whitespace.
- For each token, looks it up in `tokenMap._reverse`.
- If found, returns the original character/word; otherwise, keeps the token as-is.

---

## Running Locally

1. Clone the repo or download the folder.
2. Open `index.html` directly in your browser, or run a simple static server:

   ```bash
   # from the project root
   npx serve .
   # or
   python3 -m http.server 8080
   ```

3. Open the URL (e.g. `http://localhost:8080`) in your browser.

Type into the input box and watch the tokenized and detokenized outputs update live.

---

## Customizing the Mapping

Edit `tokenMap` in `script.js`:

- Add or change word-level mappings:

  ```js
  const tokenMap = {
    hello: "01",
    world: "02",
    // ...
  };
  ```

- Add or change character-level mappings (e.g., spaces, punctuation):

  ```js
  " ": "099", // space
  ".": "098", // period
  ",": "097", // comma
  ```

After editing and saving, refresh the browser to use the new mapping.

---

## Notes

- The UI table showing the mapping is built dynamically from `tokenMap` on page load.
- The example mapping is just a demo; you can plug in any custom scheme you want.
