import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { buildAcrostic, checkAnswer } from '../acrostic.js'
import { loadPuzzleState, savePuzzleState } from '../progress.js'
import { toParagraphs } from '../text.js'
import Lightbox from './Lightbox.jsx'
import { PhotoIcon } from './Icons.jsx'

// Photos live in the project's public/photos folder (or can be a full https:// link).
// BASE_URL makes the path work on GitHub Pages too.
function photoUrl(file) {
  if (/^https?:\/\//.test(file)) return file
  return `${import.meta.env?.BASE_URL ?? '/'}photos/${file}`
}

// view: 'clues' shows the clue cards; 'message' shows the congratulations message.
export default function Acrostic({ puzzle, solved, view = 'clues', onSolve }) {
  const { letterCells, clues, words } = useMemo(() => buildAcrostic(puzzle), [puzzle])
  const saved = useMemo(() => loadPuzzleState(puzzle.id), [puzzle.id])

  // Clue indexes answered correctly, and letters guessed directly in the grid.
  const [correct, setCorrect] = useState(() => saved.correct ?? [])
  const [guesses, setGuesses] = useState(() => saved.guesses ?? {})
  // What's typed in each clue's box.
  const [entries, setEntries] = useState(() =>
    clues.map((clue, i) => ((saved.correct ?? []).includes(i) ? clue.answer : '')),
  )
  // Clue indexes whose last check was wrong (red border).
  const [wrong, setWrong] = useState([])
  const [activeClue, setActiveClue] = useState(null)
  const [focusedCell, setFocusedCell] = useState(null)
  // Clue whose photo is open in the lightbox.
  const [photoClue, setPhotoClue] = useState(null)
  const closePhoto = useCallback(() => setPhotoClue(null), [])

  const boardRef = useRef(null)
  const cellRefs = useRef({})
  const clueRefs = useRef([])

  // Save in-progress work so it survives leaving the page.
  useEffect(() => {
    savePuzzleState(puzzle.id, { correct, guesses })
  }, [puzzle.id, correct, guesses])

  // Share the grid's height with CSS so a focused clue scrolls into view below it.
  useEffect(() => {
    const board = boardRef.current
    if (!board || typeof ResizeObserver === 'undefined') return
    const observer = new ResizeObserver(() => {
      document.documentElement.style.setProperty('--board-height', `${board.offsetHeight}px`)
    })
    observer.observe(board)
    return () => observer.disconnect()
  }, [])

  const isRevealed = (cell) => solved || (cell.clue !== null && correct.includes(cell.clue))
  const letterIn = (cell) =>
    isRevealed(cell) ? cell.char.toUpperCase() : (guesses[cell.index] ?? '')

  // Solved when every letter in the grid is right, or every clue is answered.
  const complete =
    letterCells.every((cell) => letterIn(cell) === cell.char.toUpperCase()) ||
    (clues.length > 0 && correct.length === clues.length)

  useEffect(() => {
    if (complete && !solved) {
      document.activeElement?.blur() // closes the phone keyboard
      onSolve()
    }
  }, [complete, solved, onSolve])

  // ── Grid typing ──────────────────────────────────────────
  const editableOrder = letterCells.filter((cell) => !isRevealed(cell)).map((c) => c.index)

  // Moves focus to the next (step 1) or previous (step -1) open box.
  function moveFocus(fromIndex, step) {
    const candidates = step > 0 ? editableOrder : [...editableOrder].reverse()
    const target = candidates.find((i) => (step > 0 ? i > fromIndex : i < fromIndex))
    if (target !== undefined) cellRefs.current[target]?.focus()
    return target
  }

  function setGuess(index, letter) {
    setGuesses((prev) => {
      const next = { ...prev }
      if (letter) next[index] = letter
      else delete next[index]
      return next
    })
  }

  function handleCellChange(cell, value) {
    const old = guesses[cell.index] ?? ''
    let typed = value.toUpperCase().replace(/[^A-Z]/g, '')
    if (typed.length > 1) typed = typed.replace(old, '') // keep the newly typed letter
    const letter = typed.slice(-1)
    setGuess(cell.index, letter)
    if (letter) moveFocus(cell.index, 1)
  }

  function handleCellKeyDown(cell, event) {
    if (event.key === 'Backspace' && !guesses[cell.index]) {
      event.preventDefault()
      const target = moveFocus(cell.index, -1)
      if (target !== undefined) setGuess(target, '')
    } else if (event.key === 'ArrowRight') {
      event.preventDefault()
      moveFocus(cell.index, 1)
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault()
      moveFocus(cell.index, -1)
    }
  }

  // ── Clue answers ─────────────────────────────────────────
  function handleEntryChange(i, value) {
    setEntries((prev) => prev.map((entry, j) => (j === i ? value : entry)))
    if (wrong.includes(i)) setWrong((prev) => prev.filter((j) => j !== i))
  }

  function handleCheck(i) {
    if (entries[i].trim() === '') return

    if (!checkAnswer(entries[i], clues[i].answer)) {
      setWrong((prev) => (prev.includes(i) ? prev : [...prev, i]))
      return
    }

    const nextCorrect = [...correct, i]
    setCorrect(nextCorrect)
    setWrong((prev) => prev.filter((j) => j !== i))

    // Jump to the next unanswered clue.
    const unanswered = clues.map((_, j) => j).filter((j) => !nextCorrect.includes(j))
    const next = unanswered.find((j) => j > i) ?? unanswered[0]
    const nextInput = next !== undefined ? clueRefs.current[next] : null
    if (nextInput) {
      nextInput.focus({ preventScroll: true })
      nextInput.closest('.clue')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Clue shown under the grid while a grid box is focused.
  const focused = letterCells.find((cell) => cell.index === focusedCell)
  const hintClue = focused && focused.clue !== null ? clues[focused.clue] : null

  return (
    <>
      {/* Hidden phrase grid: stays pinned to the top while scrolling */}
      <section className="board" ref={boardRef} aria-label="Hidden phrase">
        <div className="board__card">
          <div className="phrase">
            {words.map((word, w) => (
              <div className="phrase__word" key={w}>
                {word.map((cell) => {
                  if (!cell.isLetter) {
                    return (
                      <span key={cell.index} className="cell cell--punct" aria-hidden="true">
                        {cell.char}
                      </span>
                    )
                  }
                  const revealed = isRevealed(cell)
                  const letter = letterIn(cell)
                  const classes = [
                    'cell',
                    revealed && 'cell--revealed',
                    !revealed && letter && 'cell--guess',
                    cell.clue !== null && cell.clue === activeClue && 'cell--active',
                  ]
                    .filter(Boolean)
                    .join(' ')
                  const clueLabel = cell.clue !== null ? clues[cell.clue].label : null
                  return (
                    <span key={cell.index} className={classes}>
                      {clueLabel && (
                        <span className="cell__tag" aria-hidden="true">
                          {clueLabel}
                        </span>
                      )}
                      <input
                        ref={(el) => {
                          cellRefs.current[cell.index] = el
                        }}
                        value={letter}
                        readOnly={revealed}
                        tabIndex={revealed ? -1 : 0}
                        aria-label={`Phrase letter${clueLabel ? `, from clue ${clueLabel}` : ''}`}
                        inputMode="text"
                        autoCapitalize="characters"
                        autoComplete="off"
                        autoCorrect="off"
                        spellCheck={false}
                        onChange={(e) => handleCellChange(cell, e.target.value)}
                        onKeyDown={(e) => handleCellKeyDown(cell, e)}
                        onFocus={(e) => {
                          setFocusedCell(cell.index)
                          setActiveClue(cell.clue)
                          e.target.select()
                        }}
                        onBlur={() => {
                          setFocusedCell(null)
                          setActiveClue(null)
                        }}
                      />
                    </span>
                  )
                })}
              </div>
            ))}
          </div>

          <p className="board__hint">
            {hintClue ? (
              <>
                <strong>{hintClue.label}.</strong> {hintClue.question}
              </>
            ) : solved ? (
              'Every letter revealed!'
            ) : (
              'Answer the clues below, or tap a box to guess.'
            )}
          </p>
        </div>
      </section>

      {view === 'message' ? (
        // ── Congratulations page ──
        <>
          <section className="message-card">
            {/* <p className="message-card__eyebrow">🎉 {puzzle.gift} is unlocked</p> */}
            {/* <h2 className="message-card__title">{puzzle.messageTitle ?? 'Congratulations!'}</h2> */}
            {toParagraphs(puzzle.message ?? '').map((text, i) => (
              <p key={i} className="message-card__text">
                {text}
              </p>
            ))}
          </section>
          <a className="text-link" href={`#/puzzle/${puzzle.id}`}>
            ← Back to the clues
          </a>
        </>
      ) : clues.length > 0 ? (
        <ol className="clues" aria-label="Clues">
          {clues.map((clue, i) => {
            const isCorrect = solved || correct.includes(i)
            const status = isCorrect ? 'correct' : wrong.includes(i) ? 'wrong' : 'idle'
            const inputId = `clue-${puzzle.id}-${i}`
            return (
              <li
                key={i}
                className={`clue clue--${status}${activeClue === i ? ' clue--active' : ''}`}
              >
                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleCheck(i)
                  }}
                >
                  <label htmlFor={inputId} className="clue__question">
                    <span className="clue__label" aria-hidden="true">
                      {clue.label}
                    </span>
                    <span>{clue.question}</span>
                  </label>

                  <div className="clue__row">
                    <input
                      id={inputId}
                      ref={(el) => {
                        clueRefs.current[i] = el
                      }}
                      className="clue__input"
                      value={isCorrect ? clue.answer : entries[i]}
                      readOnly={isCorrect}
                      placeholder={isCorrect ? undefined : 'Your answer'}
                      aria-invalid={status === 'wrong'}
                      aria-describedby={`${inputId}-status`}
                      enterKeyHint="go"
                      autoCapitalize="none"
                      autoComplete="off"
                      autoCorrect="off"
                      spellCheck={false}
                      onChange={(e) => handleEntryChange(i, e.target.value)}
                      onFocus={() => setActiveClue(i)}
                      onBlur={() => setActiveClue(null)}
                    />
                    {!isCorrect && (
                      <button type="submit" className="clue__check">
                        Check
                      </button>
                    )}
                    {/* Photo button: appears once the clue is solved */}
                    {isCorrect && clue.photo && (
                      <button
                        type="button"
                        className="clue__photo"
                        aria-label={`See photo for ${clue.caption ?? clue.answer}`}
                        onClick={() => setPhotoClue(clue)}
                      >
                        <PhotoIcon />
                      </button>
                    )}
                  </div>

                  <div className="clue__meta">
                    <span className="clue__length">{clue.lengths.join(' + ')} letters</span>
                    <span id={`${inputId}-status`} className="clue__status" aria-live="polite">
                      {status === 'correct' && '✓ Correct'}
                      {status === 'wrong' && '✗ Not quite, try again'}
                    </span>
                  </div>
                </form>
              </li>
            )
          })}
        </ol>
      ) : (
        <p className="note">No clues yet. Add them in puzzles.js.</p>
      )}

      {view === 'message' ? null : solved ? (
        <a className="primary" href={`#/puzzle/${puzzle.id}/done`}>
          See your message →
        </a>
      ) : (
        import.meta.env?.DEV && (
          <button type="button" className="dev-skip" onClick={onSolve}>
            Skip puzzle (only shows on localhost)
          </button>
        )
      )}

      {photoClue && (
        <Lightbox
          key={photoClue.photo}
          src={photoUrl(photoClue.photo)}
          caption={photoClue.caption ?? photoClue.answer}
          onClose={closePhoto}
        />
      )}
    </>
  )
}
