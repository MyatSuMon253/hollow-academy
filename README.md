# The Hollow Academy

A third-person game set at the edge of a sealed hall. This build includes walking, courtyard interactions, and Chapter 01: The Bell Beneath the Academy.

Built with React 19, TypeScript, Three.js, and Rapier.

## Commands

```bash
npm install
npm run dev
```

Open the local URL Vite prints (usually `http://localhost:5173`).

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the Vite dev server |
| `npm run typecheck` | Typecheck the app and Vite config |
| `npm run build` | Typecheck, then build to `dist/` |
| `npm run preview` | Serve the production build |

Deploy the `dist/` folder from `npm run build`. The game needs WebGL2.

## What you can do

- Wait for the hall to finish loading.
- Choose **Continue**, **New Game**, or **Settings** from the main menu.
- Change render quality, entrance lamps, and volume. Performance turns shadows off. Settings are kept on this device.
- Walk with WASD, sprint with Shift, and look by dragging or locking the mouse.
- Press **E** near a symbol, caretaker, book, clue, puzzle, or door.
- Press **J** to open the journal, or **Esc** to pause.
- From pause, open the journal, inventory, map, or settings.
- Follow Chapter 01 from the courtyard mark to the Hidden Archive.
- Progress saves at courtyard, library, and archive checkpoints, and when returning to the menu.

## Stack

- [Vite](https://vite.dev/) and React 19
- [React Three Fiber](https://r3f.docs.pmnd.rs/) v9 and [drei](https://github.com/pmndrs/drei)
- [Rapier](https://rapier.rs/) v2 via `@react-three/rapier` (static colliders only)
- [Zustand](https://github.com/pmndrs/zustand) for menu and settings state

## Layout

```
src/
  main.tsx                 app entry and error boundary
  App.tsx                  application shell
  styles/global.css        full-screen, responsive layout
  components/
    ErrorBoundary.tsx      render-failure fallback
    layout/GameShell.tsx   canvas plus interface layers
    canvas/                scene, lights, shared meshes, lazy GLB props
    ui/                    menus, HUD, journal, inventory, map, settings, and interaction panels
  game/
    store.ts               phase, pause, and settings
    types.ts
    config/                camera, player, interactables, quests, and checkpoints
    interaction/           detection, events, and runtime interaction state
    quest/                 event-driven quest progress and journal state
    save/                  versioned local save validation and storage
    audio/                 ambient, footstep, and door sounds
    player/                movement, input, and follow camera
```
