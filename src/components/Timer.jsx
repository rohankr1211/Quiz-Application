import { useEffect, useState } from 'react'

export default function Timer({ seconds = 30, onExpire }) {
  const [remaining, setRemaining] = useState(seconds)

  useEffect(() => {
    setRemaining(seconds)
  }, [seconds])

  useEffect(() => {
    if (remaining <= 0) {
      onExpire?.()
      return
    }
    const t = setTimeout(() => setRemaining((r) => r - 1), 1000)
    return () => clearTimeout(t)
  }, [remaining, onExpire])

  return (
    <div aria-live="polite" className="text-sm text-gray-600 dark:text-gray-300">
      Time left: <span className="font-semibold">{remaining}s</span>
    </div>
  )
}

