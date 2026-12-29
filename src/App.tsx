import { GameCanvas } from './components/canvas/GameCanvas'
import { GameUI } from './components/ui/GameUI'

export function App() {
  return (
    <div className="app">
      <GameCanvas />
      <div className="vignette" />
      <GameUI />
    </div>
  )
}
