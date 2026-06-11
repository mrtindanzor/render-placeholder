# Render

A lightweight TypeScript library for replacing `{{placeholder}}` tokens in strings with values from a data object.

## Usage

```ts
import { render } from "./src/index";

render("Hello {{name}}", { name: "Ada" });
// => "Hello Ada"

render("{{greeting}}, world", { greeting: "Hi" });
// => "Hi, world"

render("{{greeting}} {{name}}", { greeting: "Good morning", name: "Ada" });
// => "Good morning Ada"
```

Missing keys are replaced with an empty string and extra whitespace is collapsed:

```ts
render("price is {{price}} USD", {});
// => "price is USD"

render("{{missing}} text", {});
// => " text"
```

Nested or malformed braces (`{{{a}}}`), placeholders with spaces inside (`{{invalid placeholders}}`) are ignored:

```ts
render("{{invalid placeholders}}", { invalid: "should not matter" });
// => "{{invalid placeholders}}"
```

## API

### `render(text, data)`

- `text` — A string containing zero or more `{{key}}` placeholders.
- `data` — An object mapping placeholder keys to `string | number` values.
- Returns the rendered string with all placeholders resolved.

Throws `ValidationError` if `text` is not a string or `data` is not an object.

## Build

```bash
pnpm build
```

Compiles TypeScript from `src/` to ES2021 JavaScript in `dist/`.

## Development

```bash
pnpm dev
```

Watches and runs the source with Bun.

```bash
pnpm start
```

Runs the compiled output at `dist/index.js`.
