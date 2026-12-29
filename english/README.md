# LASTBYTE.EXE · Kernel Run

A campus upload has stalled at 23:59. The arrow keys are stuck. One white file and its blue backup have to navigate ten memory boards together. Every board has the same controls. A single slide can collect data, flip a gate and carry a file through a portal.

## Play offline

Open `index.html` in a modern browser. This standalone release is entirely in English. All ten rooms are open from the start. The gallery shows each room's shortest route length. There is no countdown or move limit.

Either file can collect the green diamonds. The white file must then reach the upload gate. A gold chip is optional and changes the best route. Sliding a file, switching files or moving the single brake each costs one move.

- Arrow keys, WASD, swipes and on-screen buttons slide until blocked. The other file is a physical obstacle.
- Tab or Space switches focus. Tap the other file to switch on a touchscreen.
- Drag the title-bar minus into a numbered socket, tap the socket, or press 1, 2 or 3. Repeat to stow the brake. The number 0 stows it too.
- Q or the title-bar square shows landing spots. Round A and B switches flip matching gates. Stay on the P pad to hold its gate open. A portal preserves direction, an arrow turns the file.
- Z undoes an action. Y redoes it. R restarts the current room. Esc backs out. M toggles game sound.
- H offers just the next move. Shift + H plans for the gold chip. Both are optional. The rulebook also has a separate chip hint button.

The game simulates a desktop. It never accesses your files, uploads data or changes real keyboard settings. It stores the active route and best scores in local browser storage when available. The English edition has its own save slot.

## Build and test

Use a recent Node.js version. Run `node make.cjs` from this folder to rebuild the standalone HTML. Only the optional tests and preview generator need a package. Install it using `npm install`, then run `npm test` or `npm run preview`.

- `kernel.js` defines transitions. A breadth-first search over both positions, the active file, relay states, brake position and pickups finds minimum move counts and contextual hints.
- `rooms.js` holds ten curated maps and verified benchmarks. They were selected from generated candidates using solvability, route lengths and tool-dependency checks.
- `play.js` runs the animation queue, undo, saves and effects. `input.js` handles pointer and keyboard controls.
- `pixel.js`, `sprites.js`, `primitives.js`, `board.js` and `desktop.js` draw the game procedurally. `frame.html` hosts the canvas, touch controls and short Web Audio effects.
- `test.cjs` checks toolbar parity, both route types, English text, pointer / keyboard / swipe replays, burst input, undo, resume and the help screen.

Run `node check.cjs` to test the built HTML at three simulated viewport sizes. The optional `node teaser.cjs` script renders a silent gameplay clip with FFmpeg.

## AI disclosure

The project lead asked for a desktop puzzle game in geek pixel art, harder puzzles and the same tools in every room. OpenAI Codex developed this prototype from that feedback, including code, programmatic visuals, puzzle generation, layout selection and tests. Record each participant's actual work and AI use before a competition submission.
