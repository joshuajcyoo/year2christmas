// Turns a puzzle from puzzles.js into an acrostic layout.
//
// Each letter of each clue's answer is matched to a spot in the hidden
// phrase that has the same letter. Letters the phrase doesn't have (or
// has already used up) are skipped. The spots are picked with a fixed
// "random" seed, so they stay the same every time the page loads but
// don't all bunch up at the start of the phrase.

// Answers are compared in lowercase with spaces and punctuation removed,
// so "Dove's Luncheonette", "doves luncheonette" and the iPhone's curly
// apostrophe (’) all count as the same answer.
export const normalize = (text) => text.toLowerCase().replace(/[^a-z0-9]/g, '')

export function checkAnswer(input, answer) {
  const typed = normalize(input)
  return typed !== '' && typed === normalize(answer)
}

const isLetter = (char) => /[a-z]/i.test(char)

// Tiny seeded random number generator (mulberry32).
function seededRandom(seed) {
  let state = seed >>> 0
  return () => {
    state = (state + 0x6d2b79f5) >>> 0
    let t = state
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export function buildAcrostic(puzzle) {
  const cells = [...puzzle.phrase].map((char, index) => ({
    index,
    char,
    isLetter: isLetter(char),
    clue: null, // which clue reveals this letter
  }))

  const random = seededRandom(puzzle.id * 7919 + 17)

  const clues = (puzzle.clues ?? []).map((clue, clueIndex) => {
    const positions = []
    for (const letter of clue.answer.toLowerCase()) {
      if (!isLetter(letter)) continue
      const options = cells.filter(
        (cell) => cell.isLetter && cell.clue === null && cell.char.toLowerCase() === letter,
      )
      if (options.length === 0) continue // letter not in the phrase (or used up): skipped
      const cell = options[Math.floor(random() * options.length)]
      cell.clue = clueIndex
      positions.push(cell.index)
    }

    return {
      ...clue,
      label: String.fromCharCode(65 + clueIndex), // A, B, C...
      positions,
      // Letter count per word, not counting punctuation (Dove's = 5)
      lengths: clue.answer
        .trim()
        .split(/\s+/)
        .map((word) => word.replace(/[^a-z0-9]/gi, '').length),
    }
  })

  // Group cells into words so a word never splits across lines.
  const words = []
  let word = []
  for (const cell of cells) {
    if (cell.char === ' ') {
      if (word.length) words.push(word)
      word = []
    } else {
      word.push(cell)
    }
  }
  if (word.length) words.push(word)

  const letterCells = cells.filter((cell) => cell.isLetter)

  // Heads-up (browser console only) if some phrase letters have no clue.
  const uncovered = letterCells.filter((cell) => cell.clue === null).map((cell) => cell.char)
  if (clues.length > 0 && uncovered.length > 0) {
    console.warn(
      `Puzzle ${puzzle.id}: ${uncovered.length} letter(s) in the phrase aren't covered by any clue: ${uncovered.join(', ')}. She can still guess them in the grid.`,
    )
  }

  return { letterCells, clues, words }
}
