# StudyBuddy Demo

This repo contains the current web demo for the StudyBuddy SAT app.

It is a small React + Vite project built so the team can open it, run it locally, and continue building from the current UI.

## What Is In This Repo

- `ClaudeStudyBuddy.jsx`
  - Main app shell and current SAT-focused HUD/home screen
  - This is the main file you are building from
- `ChatBot.jsx`
  - Buddy chat screen
- `FlashMission.jsx`
  - Flash Mission screen
- `Leaderboard.jsx`
  - Friends / leaderboard screen
- `main.jsx`
  - React entry point
- `index.html`
  - Vite HTML entry
- `package.json`
  - Project dependencies and scripts
- `vite.config.js`
  - Vite config

## What Was Intentionally Left Out

These should not be committed:

- `node_modules/`
- `dist/`

They are ignored by `.gitignore`.

## How To Run It

1. Open a terminal in the project folder.
2. Run:

```bash
npm install
npm run dev
```

3. Open the local URL shown in the terminal.
   - Usually `http://localhost:5173`

## How To Build It

```bash
npm run build
```

This creates a production build in `dist/`.

## Current App Structure

- Top HUD stays visible across the app
- Bottom nav switches between:
  - `Buddy`
  - `Home`
  - `Friends`
- Flash notifications can open the Flash Mission screen
- Home is the current main focus:
  - SAT timer strip
  - arena / roadmap card
  - daily quest
  - quick practice

## Important Note For The Team

If you are making UI changes, start in:

`ClaudeStudyBuddy.jsx`

That file currently controls the main shell and the home layout.

## Recommended Team Workflow

1. Pull the latest version of the repo.
2. Run `npm install`.
3. Run `npm run dev`.
4. Make your changes in separate branches.
5. Merge back after testing.
