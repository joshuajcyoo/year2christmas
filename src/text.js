// Turns a message written in puzzles.js into paragraphs.
// A blank line starts a new paragraph; indentation is removed.
export function toParagraphs(text = '') {
  return text
    .trim()
    .split(/\n\s*\n/)
    .map((paragraph) =>
      paragraph
        .split('\n')
        .map((line) => line.trim())
        .join('\n'),
    )
}
