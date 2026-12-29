import { GameCanvas } from '../canvas/GameCanvas'
import { ErrorBoundary } from '../ErrorBoundary'
import { DialoguePanel } from '../ui/DialoguePanel'
import { InspectionPanel } from '../ui/InspectionPanel'
import { InteractionPrompt } from '../ui/InteractionPrompt'
import { LoadingScreen } from '../ui/LoadingScreen'
import { MainMenu } from '../ui/MainMenu'
import { PlayChrome } from '../ui/PlayChrome'

export function GameShell() {
  return (
    <div className="app">
      <ErrorBoundary>
        <GameCanvas />
      </ErrorBoundary>
      <div className="vignette" />
      <div className="ui-layer">
        <LoadingScreen />
        <MainMenu />
        <PlayChrome />
        <InteractionPrompt />
        <InspectionPanel />
        <DialoguePanel />
      </div>
    </div>
  )
}
