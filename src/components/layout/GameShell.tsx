import { useMemo } from 'react'
import { GameCanvas } from '../canvas/GameCanvas'
import { ErrorBoundary } from '../ErrorBoundary'
import { checkWebGL2 } from '../../game/graphics/webgl'
import { DialoguePanel } from '../ui/DialoguePanel'
import { InspectionPanel } from '../ui/InspectionPanel'
import { InteractionPrompt } from '../ui/InteractionPrompt'
import { InventoryPanel } from '../ui/InventoryPanel'
import { JournalPanel } from '../ui/JournalPanel'
import { MapPanel } from '../ui/MapPanel'
import { PauseControls } from '../ui/PauseControls'
import { PauseMenu } from '../ui/PauseMenu'
import { PuzzlePanel } from '../ui/PuzzlePanel'
import { QuestHud } from '../ui/QuestHud'
import { QuestNotice } from '../ui/QuestNotice'
import { AssetNotice } from '../ui/AssetNotice'
import { LoadingScreen } from '../ui/LoadingScreen'
import { MainMenu } from '../ui/MainMenu'
import { PlayChrome } from '../ui/PlayChrome'
import { UnsupportedBrowser } from '../ui/UnsupportedBrowser'

export function GameShell() {
  const webgl = useMemo(() => checkWebGL2(), [])

  if (!webgl.ok) {
    return (
      <div className="app">
        <UnsupportedBrowser reason={webgl.reason} />
      </div>
    )
  }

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
        <QuestHud />
        <PauseControls />
        <PauseMenu />
        <InventoryPanel />
        <MapPanel />
        <InteractionPrompt />
        <InspectionPanel />
        <DialoguePanel />
        <PuzzlePanel />
        <JournalPanel />
        <QuestNotice />
        <AssetNotice />
      </div>
    </div>
  )
}
