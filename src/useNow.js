import { useEffect, useState } from 'react'

// TESTING: add ?now=2026-12-25 (or ?now=2026-12-24T23:59:30) to the
// URL to pretend it's that date. The clock keeps ticking from there.
function readOffset() {
  let value = new URLSearchParams(window.location.search).get('now')
  if (!value) return 0
  // A bare date like 2026-12-25 would be read as UTC, so treat it as local midnight.
  if (/^\d{4}-\d{2}-\d{2}$/.test(value)) value += 'T00:00'
  const fake = new Date(value)
  return Number.isNaN(fake.getTime()) ? 0 : fake.getTime() - Date.now()
}

const offset = readOffset()

export function getNow() {
  return new Date(Date.now() + offset)
}

// Returns the current time and re-renders every second.
export function useNow() {
  const [now, setNow] = useState(getNow)

  useEffect(() => {
    const timer = setInterval(() => setNow(getNow()), 1000)
    return () => clearInterval(timer)
  }, [])

  return now
}
