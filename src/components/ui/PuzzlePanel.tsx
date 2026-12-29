import { useState } from 'react'
import { submitPuzzle } from '../../game/interaction/resolve'
import { useInteractionStore } from '../../game/interaction/store'

const LABELS: Record<string, string> = {
  moon: 'Moon',
  bell: 'Bell',
  eye: 'Eye',
  key: 'Key',
}

export function PuzzlePanel() {
  const puzzle = useInteractionStore((state) => state.puzzle)
  const setPuzzleGuess = useInteractionStore((state) => state.setPuzzleGuess)
  const closePuzzle = useInteractionStore((state) => state.closePuzzle)
  const [error, setError] = useState('')

  if (!puzzle) return null

  const cycle = (index: number) => {
    const current = puzzle.symbols.indexOf(puzzle.guess[index])
    const next = puzzle.symbols[(current + 1) % puzzle.symbols.length]
    const guess = [...puzzle.guess]
    guess[index] = next
    setPuzzleGuess(guess)
    setError('')
  }

  return (
    <div className="interaction-overlay">
      <section className="panel interaction-panel" aria-labelledby="puzzle-title">
        <p className="eyebrow">Puzzle</p>
        <h1 id="puzzle-title">{puzzle.title}</h1>
        <p className="lede">Set the three seals, then try the lock.</p>
        <div className="puzzle-row">
          {puzzle.guess.map((symbol, index) => (
            <button key={index} type="button" className="ghost puzzle-seal" onClick={() => cycle(index)}>
              {LABELS[symbol] ?? symbol}
            </button>
          ))}
        </div>
        {error && <p className="interaction-meta">{error}</p>}
        <div className="menu-actions">
          <button
            type="button"
            className="primary"
            onClick={() => {
              if (!submitPuzzle()) setError('The seals stay dark.')
            }}
          >
            Try the lock
          </button>
          <button type="button" className="ghost" onClick={closePuzzle}>
            Step back
          </button>
        </div>
      </section>
    </div>
  )
}
