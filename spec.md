# Specification

## Summary
**Goal:** Build a couples adult party game called "Our Little Secret" — a pass-and-play, single-device game where Player 1 secretly answers intimate/provocative multiple-choice questions and Player 2 tries to guess their answer, followed by a dare for the wrong guesser.

**Planned changes:**
- Backend actor storing 200+ questions split between "Spicy" (intimate preferences) and "Wild" (provocative fantasies) modes, each with 3–4 multiple-choice answers, queryable by mode and random count
- Backend actor storing 40+ built-in dares tagged by intensity (Moderate / Bold / Wild), with support for adding and listing custom dares per session
- Backend actor tracking game session state: current player turn, scores, match history (question, answers, outcome per round), with functions to submit answers, record outcomes, advance turns, and reset
- Home screen with app name, tagline, mode selector (Spicy/Wild), session type selector (Quick = 5 questions / Special Night = 20 questions), dare intensity selector (Moderate/Bold/Wild), and a Start Game button
- Player 1 answer screen showing the question and multiple-choice options; after selection the chosen answer is masked/hidden, then a "Pass to Player 2" button appears
- Player 2 guess screen showing the same question and choices; after selecting, a "Reveal Answer" button triggers a full-screen suspense animation before revealing the correct answer, guess result, and who pays the dare
- Dare screen that auto-draws a random dare at the configured intensity; options to re-roll, mark as completed (advancing the round with swapped roles), or create a custom dare
- Scoreboard and match history screen accessible during play; end-of-session summary with final scores, round history, "Play Again" and "Change Mode" options
- Cohesive dark theme across all screens: black backgrounds, wine-red (#8B0000) and deep purple (#4B0082) accents, elegant typography, smooth fade/scale transitions, glow effects on selected elements, card-based layout
- All question and dare data preloaded locally so the app works fully offline

**User-visible outcome:** A couple can launch the app, pick a game mode and intensity, and play a full pass-and-play guessing game with secret answers, suspenseful reveals, auto-assigned dares, score tracking, and match history — all on one device with no internet required.
