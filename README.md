# The Hollow Academy

A first-person game shell set at the edge of a sealed hall. This build is the application frame only: a full-screen 3D view, a loading screen, and a main menu. Player movement and quests are not in yet.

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

## What you can do

- Wait for the hall to finish loading.
- Choose **Start Game** or **Settings** from the main menu.
- Change render quality and the entrance lamps. Settings last for this visit only.
- Drag to look around the placeholder academy. There is no walking yet.
- Return to the menu from the corner button.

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
    canvas/                scene, lights, ground, academy
    ui/                    loading screen, menu, settings
  game/
    store.ts               phase and settings
    types.ts
    config/scene.ts        camera and fog
```
