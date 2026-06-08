# Knot Theory Demo Suite

Interactive tools for the *Introduction to Knot Theory* (APAM) talk.
React + Vite, one tab per tool, deploys to GitHub Pages.

This is the **shell**: theme, tab routing, and deploy pipeline, with one
placeholder tool so everything builds end-to-end. You add the real tools as
you finish them.

---

## The easiest way to run this (GitHub Codespaces — no installs)

You have GitHub already, and this path needs **no Node install and almost no
terminal**. Everything runs in your browser.

### 1. Put this folder in a GitHub repo
- On github.com, click **New repository**. Name it (e.g. `knot-suite`),
  make it Public, create it.
- On the new repo page, click **Add file → Upload files**, drag in
  *everything inside this folder* (not `node_modules` — there isn't one yet),
  and commit.

### 2. Open a Codespace
- On the repo page: green **Code** button → **Codespaces** tab →
  **Create codespace on main**.
- A VS Code editor opens in your browser. Node is already installed.

### 3. Run it (two lines in the terminal at the bottom)
```
npm install
npm run dev
```
A popup says the app is running — click **Open in Browser**. You'll see the
shell with the Projection tab. Edits you save reload instantly.

### 4. Turn on automatic deploy (one-time)
- Repo **Settings → Pages → Source: GitHub Actions**.
- Every time you push to `main`, the site rebuilds and publishes itself.
  Your live URL appears under **Settings → Pages** (looks like
  `https://YOURNAME.github.io/knot-suite/`).
- You never run a deploy command — the workflow in
  `.github/workflows/deploy.yml` does it.

That's the whole pipeline. From here, every new tool is a drop-in.

---

## Adding a tool

1. Build the tool as one `.jsx` file with a default export (matching the
   look of the others — they all import tokens from `src/theme.js`).
2. Drop the file into `src/tools/`.
3. Import it and add one line to the array in `src/tools/index.js`.

The tab button, the `Ctrl/⌘ + number` shortcut, and mounting are automatic.

## Changing the look

Edit `src/theme.js` — it's the single source of truth. One change updates
every tool and the shell. (Keep `KNOT_SUITE_CONTRACT.md` in sync as the
human-readable intent doc.)

## Keyboard
- `Ctrl/⌘ + 1…9` — switch tool (the shell)
- bare `1…9`, arrows, `Space`, `R` — handled by whatever tool is open

## Local install instead (optional, later)
If you'd rather run on your own machine: install Node from nodejs.org
(GUI installer, no terminal), then `npm install` and `npm run dev`.
