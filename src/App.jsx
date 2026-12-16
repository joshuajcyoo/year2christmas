import { useEffect, useState } from 'react'
import Home from './pages/Home.jsx'
import Puzzle from './pages/Puzzle.jsx'
import { useNow } from './useNow.js'
import { useSolved } from './progress.js'
import './App.css'

// Tiny hash router: "#/" is home, "#/puzzle/1" is a puzzle's clues,
// and "#/puzzle/1/done" is its congratulations page.
// Hash URLs work on GitHub Pages without any extra setup.
function useHash() {
  const [hash, setHash] = useState(window.location.hash)

  useEffect(() => {
    function onChange() {
      setHash(window.location.hash)
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return hash
}

export default function App() {
  const hash = useHash()
  const now = useNow()
  const { solved, markSolved } = useSolved()

  const puzzleMatch = hash.match(/^#\/puzzle\/(\d+)(\/done)?$/)
  if (puzzleMatch) {
    return (
      <Puzzle
        id={Number(puzzleMatch[1])}
        view={puzzleMatch[2] ? 'done' : 'clues'}
        now={now}
        solved={solved}
        onSolve={markSolved}
      />
    )
  }

  return <Home now={now} solved={solved} />
}
