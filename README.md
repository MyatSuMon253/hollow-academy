# The Hollow Academy

A short first-person puzzle game set in the Vestibule of Echoes. The inner gate is sealed. Speak with the lamp-keeper, recover three hidden sigils, and lay them on the altar in the order the stone remembers.

Built with React, TypeScript, Three.js, and Rapier.

## Play

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`). Click **Enter the vestibule**, then click the hall to look around.

### Controls

| Key | Action |
| --- | --- |
| Mouse | Look (click to lock the pointer) |
| WASD | Move |
| Shift | Sprint |
| Space | Jump |
| E | Interact, advance dialogue, or close an examine panel |
| 1–9 | Pick a dialogue choice |
| Tab | Quest log |
| I | Satchel |
| Esc | Close a panel, or pause |

There is no save file. **Return to title** from the pause menu starts the rite over.

## What you are doing

The hall keeps one main quest, **The Vestibule of Echoes**, and an optional set of notes called **Marginalia**.

- Talk to Elowen Voss. She keeps the lamps, not the gate.
- Find the Ash, Moon, and Key sigils. One of them is not on the floor.
- Read the inscription by the altar before you place anything.
- Place the sigils in the order the floor already knows. A wrong vow does not open the gate.
- Cross the threshold once the inner landing is breathing again.

The exact order is in the hall. This README will not spoil it.

## Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run typecheck` | Typecheck the app and Vite config |
| `npm run build` | Typecheck, then build to `dist/` |
| `npm run preview` | Serve the production build |
| `npm test:logic` | Run the dialogue, rite, and interaction checks |

`test:logic` uses Node's type-stripping runner. No test framework is installed.

## Stack

- [Vite](https://vite.dev/) and React 19
- [React Three Fiber](https://r3f.docs.pmnd.rs/) and [drei](https://github.com/pmndrs/drei)
- [Rapier](https://rapier.rs/) via `@react-three/rapier` for movement and collision
- [Zustand](https://github.com/pmndrs/zustand) for game state
- Web Audio for footsteps, the hall bed, and rite cues

## Layout

```
src/
  components/canvas/   hall, player, camera, gate, sigils
  components/ui/       HUD, dialogue, quests, satchel, pause
  game/config/         dialogue, items, quests, world layout
  game/logic/          rite check and interaction prompts
  game/store.ts        play state
scripts/check-game-logic.ts
```

World positions live in `src/game/config/world.ts`. Dialogue and the sigil order live in config, not in the mesh components, so the logic checks can run without a canvas.

## Requirements

Node.js 22 or newer is a safe bet (`test:logic` needs `--experimental-strip-types`). A desktop browser with WebGL is required. Pointer lock does not work well on phones.
