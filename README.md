# LASTBYTE.EXE · Kernel Run

**[Play Kernel Run in your browser](https://realcacl2.github.io/lastbyte-kernel-run/)** · Cosmo Hacks 2026 · College+ division

At 11:59 PM the arrow keys stick. Your assignment slides straight past the upload gate. Can you make your backup file get in the way?

## A five-minute challenge for a study group

Open **01 · Sticky Keys**. Have one student predict the landing square and a second student try to reach the gate in seven moves. Now require the gold chip. Why does the best route grow to thirteen moves? Press Q to check a prediction, Z to backtrack or H to see one step from the current board. Swap roles and try **03 · Bit Flip**, where the minimize button doubles as a brake.

The two goals give students a concrete way to discuss shortest paths, constraints and how a change in the goal changes a solution. Ten boards are available from the start. There is no countdown or move limit.

## Play offline

Open `index.html` in a modern browser. This standalone release is entirely in English. The gallery shows each room's shortest route length.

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

## Development and credits

Cosmo Hacks 2026 · College+ · @RealCaCl2, @kon984389 and @kyrieirving66888 on Devpost.

This project began during the event. The history includes the initial campus desktop prototype, the change to sliding puzzles with a shared toolbar, and the English edition. No earlier hackathon entry was reused.

**AI use.** The project lead chose the desktop puzzle concept and pixel aesthetic, challenged the difficulty of the early levels and asked for consistent tools across rooms and an English edition. OpenAI Codex implemented the game, drew the pixel graphics in code, generated and screened puzzle layouts, wrote tests, localized the game and helped prepare the submission and demo. The hints use local breadth-first search. No AI service runs during play.

The game uses browser APIs. The development scripts use [@napi-rs/canvas](https://github.com/Brooooooklyn/canvas) for offscreen rendering and [FFmpeg](https://ffmpeg.org/) for video encoding. The pixel graphics and game sound effects are generated in code.
