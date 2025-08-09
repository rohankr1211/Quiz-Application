import { useEffect, useState } from 'react'
import { useAuth } from '../providers/AuthProvider.jsx'
import { saveUserHighScore, listUserHighScores } from '../services/scoreService.js'

export default function HighScores() {
  const { user } = useAuth()
  const [scores, setScores] = useState([])

  useEffect(() => {
    ;(async () => {
      if (!user) return
      const list = await listUserHighScores(user.uid)
      setScores(list)
    })()
  }, [user])

  return (
    <div className="card">
      <h3 className="mb-3 text-lg font-semibold">High Scores</h3>
      <ul className="grid gap-2">
        {scores.map((s) => (
          <li key={s.id} className="flex items-center justify-between border-b border-gray-200 pb-2 text-sm last:border-0 dark:border-gray-800">
            <span>{new Date(s.createdAt).toLocaleString()}</span>
            <span className="font-semibold">{s.score}</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

