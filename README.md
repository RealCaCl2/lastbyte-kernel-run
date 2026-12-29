# LASTBYTE.EXE · 末班提交

It is 23:59. A homework file is stranded on a campus desktop. Get it into the glowing upload gate before the clock rolls over. The clock is part of a puzzle, so take as much time as you need.

## Play

Open `index.html` in a modern browser. The whole game runs offline. Use the language switch on the title bar for English or Chinese. Landscape works best on phones.

- Walk with A and D, the left and right arrows, or tap your destination. Jump with W, Up or Space from room 02 onward.
- Explore the simulated desktop with a mouse or touch. Some controls can be grabbed, some change the scenery, and some affect your file. Try Ctrl+C and Ctrl+V when the copy buttons appear.
- H shows a clue. R resets the current room. M toggles sound. Esc returns to the menu. The room directory lets you play in any order.
- Each room has an optional gold chip. Carry it through the gate to keep it. A fall returns the file to the start and resets that chip, while most changes to the room persist.

The game demonstrates desktop interactions through physical puzzles. The window, clipboard, sound slider, clock and upload gate all exist inside the game. No files are uploaded and no real system settings are changed. Completed rooms, chips, language, audio preference and last room are saved in local browser storage when available.

## Build and verify

Run `node make.cjs` with a modern Node.js version to rebuild `index.html`. No packages are needed to build or play.

For the optional rendering and replay tests, run `npm install` and then `npm test`. The tests use a local canvas with simulated pointer and keyboard events to clear all ten rooms, collect every chip and verify progress in both languages. Run `npm run preview` for sample PNG screenshots.

- `levels.js` contains the ten puzzles, tool effects and fixed-step collision logic.
- `pixel.js` draws the skyline and bitmap letters. `objects.js` draws the sprites and platforms.
- `desktop.js` draws the interface. `game.js` manages input, state, effects and menus.
- `frame.html` supplies browser controls, local saves and short Web Audio effects.

## Development disclosure

This prototype was developed with OpenAI Codex. The project lead requested a puzzle world with changing rules, interactive system buttons and a geek pixel-art style. Codex produced the game concept and levels from those directions, wrote the implementation and programmatic artwork, and assisted with testing and packaging. The prototype makes no claim of additional team contributions. Document each participant's actual work and the use of AI before entering a competition.
