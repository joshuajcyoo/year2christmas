import { useCallback, useState } from 'react'
import { puzzles, siteTitle, siteSubtitle, aboutTitle, aboutMessage } from '../puzzles.js'
import Countdown from '../components/Countdown.jsx'
import AboutModal from '../components/AboutModal.jsx'
import { CheckIcon, GiftIcon, LockIcon } from '../components/Icons.jsx'

const formatDate = (date) =>
  date.toLocaleDateString(undefined, { month: 'short', day: 'numeric' })

function getStatus(puzzle, now, solved) {
  if (solved.includes(puzzle.id)) return 'solved'
  if (now >= puzzle.unlockAt) return 'open'
  return 'locked'
}

const statusText = {
  solved: () => 'Unlocked',
  open: () => 'Ready',
  locked: (puzzle) => formatDate(puzzle.unlockAt),
}

const statusIcon = { solved: CheckIcon, open: GiftIcon, locked: LockIcon }

// Decides what the main button says for the selected gift.
function getAction(puzzle, now, solved) {
  const status = getStatus(puzzle, now, solved)
  const previous = puzzles.find((p) => p.id === puzzle.id - 1)
  const previousSolved = !previous || solved.includes(previous.id)
  const allSolved = puzzles.every((p) => solved.includes(p.id))

  if (status === 'solved') {
    return {
      label: `View puzzle ${puzzle.id}`,
      note: allSolved
        ? 'You solved every puzzle. Tap a gift to revisit it.'
        : `You solved this one. ${puzzle.gift} is unlocked.`,
      disabled: false,
    }
  }

  if (status === 'locked') {
    let note = `Puzzle ${puzzle.id} opens ${formatDate(puzzle.unlockAt)}.`
    if (!previous) note = `Your first puzzle opens ${formatDate(puzzle.unlockAt)}.`
    else if (previousSolved)
      note = `Good job. Come back ${formatDate(puzzle.unlockAt)} for the next puzzle.`
    return { label: `Puzzle ${puzzle.id} is locked`, note, disabled: true }
  }

  // Open, but the puzzle before it hasn't been solved yet.
  if (!previousSolved) {
    return {
      label: `Puzzle ${puzzle.id} is waiting`,
      note: `Solve Puzzle ${previous.id} first to unlock this one.`,
      disabled: true,
    }
  }

  return {
    label: `Solve Puzzle ${puzzle.id}`,
    note: `${puzzle.gift} is ready to unlock.`,
    disabled: false,
  }
}

export default function Home({ now, solved }) {
  // Start with the first unsolved puzzle selected (or the last one if all are solved).
  const current = puzzles.find((p) => !solved.includes(p.id)) ?? puzzles.at(-1)
  const [selectedId, setSelectedId] = useState(current.id)
  const selected = puzzles.find((p) => p.id === selectedId)

  const [aboutOpen, setAboutOpen] = useState(false)
  const closeAbout = useCallback(() => setAboutOpen(false), [])
  const allSolved = puzzles.every((p) => solved.includes(p.id))

  // The next puzzle to go live, if any are still in the future.
  const upcoming = puzzles.find((p) => p.unlockAt > now)
  const action = getAction(selected, now, solved)

  return (
    <main className="home">
      <header className="home__header">
        <div className="home__heading">
          <h1>{siteTitle}</h1>
          {/* <p className="subtitle">{siteSubtitle}</p> */}
        </div>
        {allSolved && (
          <button
            type="button"
            className="header-btn"
            aria-haspopup="dialog"
            onClick={() => setAboutOpen(true)}
          >
            About
          </button>
        )}
      </header>

      {aboutOpen && (
        <AboutModal title={aboutTitle} message={aboutMessage} onClose={closeAbout} />
      )}

      <ol className="gifts" aria-label="Gifts">
        {puzzles.map((puzzle) => {
          const status = getStatus(puzzle, now, solved)
          const Icon = statusIcon[status]
          return (
            <li key={puzzle.id}>
              <button
                type="button"
                className={`gift gift--${status}`}
                aria-pressed={puzzle.id === selectedId}
                onClick={() => setSelectedId(puzzle.id)}
              >
                <span className="gift__icon" aria-hidden="true">
                  <Icon />
                </span>
                <span className="gift__name">{puzzle.gift}</span>
                <span className="gift__status">{statusText[status](puzzle)}</span>
              </button>
            </li>
          )
        })}
      </ol>

      <section className="action">
        <button
          type="button"
          className="primary"
          disabled={action.disabled}
          onClick={() => {
            // Solved puzzles open on their congratulations page.
            const isSolved = solved.includes(selected.id)
            window.location.hash = `#/puzzle/${selected.id}${isSolved ? '/done' : ''}`
          }}
        >
          {action.label}
        </button>
        <p className="note">{action.note}</p>
      </section>

      {upcoming && (
        <Countdown
          label={`Puzzle ${upcoming.id} goes live in`}
          target={upcoming.unlockAt}
          now={now}
        />
      )}
    </main>
  )
}
