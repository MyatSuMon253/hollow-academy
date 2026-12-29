import { CompletionOverlay } from './CompletionOverlay'
import { DialogueBox } from './DialogueBox'
import { ExaminePanel } from './ExaminePanel'
import { GameInput } from './GameInput'
import { HUD } from './HUD'
import { InventoryPanel } from './InventoryPanel'
import { Notifications } from './Notifications'
import { PauseMenu } from './PauseMenu'
import { PlacementPanel } from './PlacementPanel'
import { QuestLog } from './QuestLog'
import { StartScreen } from './StartScreen'

export function GameUI() {
  return (
    <div className="ui-layer">
      <GameInput />
      <HUD />
      <Notifications />
      <DialogueBox />
      <ExaminePanel />
      <PlacementPanel />
      <QuestLog />
      <InventoryPanel />
      <CompletionOverlay />
      <PauseMenu />
      <StartScreen />
    </div>
  )
}
