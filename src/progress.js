import { useState } from 'react'

// Everything is saved in the browser, so progress is per device.
const SOLVED_KEY = 'christmas-puzzles-solved'
const PUZZLE_KEY_PREFIX = 'christmas-puzzle-'

function read(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback
  } catch {
    return fallback
  }
}

function write(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage can be unavailable (e.g. some private browsing modes); progress just won't persist.
  }
}

// TESTING: add ?reset to the URL to clear all progress.
if (new URLSearchParams(window.location.search).has('reset')) {
  try {
    Object.keys(localStorage)
      .filter((key) => key === SOLVED_KEY || key.startsWith(PUZZLE_KEY_PREFIX))
      .forEach((key) => localStorage.removeItem(key))
  } catch {
    // Nothing to clear.
  }
}

// Which puzzles are fully solved.
export function useSolved() {
  const [solved, setSolved] = useState(() => read(SOLVED_KEY, []))

  function markSolved(id) {
    if (solved.includes(id)) return
    const next = [...solved, id]
    write(SOLVED_KEY, next)
    setSolved(next)
  }

  return { solved, markSolved }
}

// In-progress work on one puzzle: correct clues and letters guessed in the grid.
export const loadPuzzleState = (id) => read(PUZZLE_KEY_PREFIX + id, {})
export const savePuzzleState = (id, state) => write(PUZZLE_KEY_PREFIX + id, state)
