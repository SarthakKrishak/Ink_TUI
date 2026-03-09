# My Ink App

A minimal Ink-based CLI UI example using React.

## Getting Started

1. Clone the repository:

   ```bash
   git clone <repo-url>
   cd my-ink-app
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Build and run:
   ```bash
   npm run start
   ```

The source code lives in `source/app.js`; building transpiles it to `dist/app.js`.

## Demo

![Ink UI demo](./screenshots/demo.png)

The screenshot above shows the app running after `npm start`.

## Files to Push

- `package.json` and `package-lock.json`
- `babel.config.json`
- `source/` directory with application code
- `.gitignore` (if not present, add one to ignore `node_modules` and `dist`)

Avoid committing `node_modules` and compiled output in `dist` unless necessary.
