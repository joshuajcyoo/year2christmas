import { puzzles } from '../puzzles.js'
import Acrostic from '../components/Acrostic.jsx'

function goHome() {
  window.location.hash = '#/'
}

// view is 'clues' (#/puzzle/1) or 'done' (#/puzzle/1/done).
export default function Puzzle({ id, view, now, solved, onSolve }) {
  const puzzle = puzzles.find((p) => p.id === id)
  const previous = puzzles.find((p) => p.id === id - 1)
  const isSolved = solved.includes(id)

  let message = null
  if (!puzzle) message = "That puzzle doesn't exist."
  else if (now < puzzle.unlockAt) message = "This puzzle isn't open yet."
  else if (previous && !solved.includes(previous.id))
    message = `Solve puzzle ${previous.id} first.`

  function handleSolve() {
    onSolve(puzzle.id)
    // Give the last letters a moment to appear, then show the congratulations page.
    setTimeout(() => {
      if (window.location.hash === `#/puzzle/${puzzle.id}`) {
        window.location.hash = `#/puzzle/${puzzle.id}/done`
      }
    }, 900)
  }

  return (
    <main className="puzzle">
      {/* Same header on the clues page and the congratulations page */}
      <header className="puzzle__header">
        <button type="button" className="back" onClick={goHome}>
          ← Gifts
        </button>
        <h1>{puzzle ? `Puzzle ${puzzle.id}` : 'Puzzle'}</h1>
        {!message && <p className="subtitle">Answer the clues to reveal the phrase.</p>}
      </header>

      {message ? (
        <p className="note">{message}</p>
      ) : (
        <Acrostic
          key={puzzle.id}
          puzzle={puzzle}
          solved={isSolved}
          // The congratulations page only shows once the puzzle is solved.
          view={view === 'done' && isSolved ? 'message' : 'clues'}
          onSolve={handleSolve}
        />
      )}
    </main>
  )
}
