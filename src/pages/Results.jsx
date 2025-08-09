import { useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useQuiz } from '../providers/QuizProvider.jsx'
import { useAuth } from '../providers/AuthProvider.jsx'
import { saveUserHighScore } from '../services/scoreService.js'

export default function Results() {
  const { questions, answers } = useQuiz()
  const { user } = useAuth()

  const { correct, incorrect, breakdown, score } = useMemo(() => {
    let correct = 0
    const breakdown = questions.map((q) => {
      const userIndex = answers[q.id]
      const isCorrect = userIndex === q.correctIndex
      if (isCorrect) correct += 1
      return { id: q.id, question: q.question, userIndex, correctIndex: q.correctIndex, options: q.options, isCorrect }
    })
    const incorrect = questions.length - correct
    const score = Math.round((correct / Math.max(1, questions.length)) * 100)
    return { correct, incorrect, breakdown, score }
  }, [answers, questions])

  useEffect(() => {
    if (user && Number.isFinite(score)) {
      saveUserHighScore(user.uid, score)
    }
  }, [user, score])

  return (
    <div className="grid gap-6">
      <div className="card">
        <h2 className="text-2xl font-bold">Your Results</h2>
        <div className="mt-2 grid grid-cols-3 gap-4 text-center">
          <div>
            <div className="text-sm text-gray-500">Score</div>
            <div className="text-3xl font-extrabold">{score}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Correct</div>
            <div className="text-3xl font-extrabold text-green-600">{correct}</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Incorrect</div>
            <div className="text-3xl font-extrabold text-red-600">{incorrect}</div>
          </div>
        </div>
      </div>
      <div className="card">
        <h3 className="mb-3 text-lg font-semibold">Breakdown</h3>
        <ul className="grid gap-3">
          {breakdown.map((b) => (
            <li key={b.id} className="rounded border border-gray-200 p-3 dark:border-gray-800">
              <div className="font-medium">{b.question}</div>
              <div className="mt-1 text-sm">Your answer: {b.userIndex != null ? b.options[b.userIndex] : 'No answer'}</div>
              <div className="text-sm">Correct answer: {b.options[b.correctIndex]}</div>
              <div className={b.isCorrect ? 'text-green-600' : 'text-red-600'}>
                {b.isCorrect ? 'Correct' : 'Incorrect'}
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="flex gap-2">
        <Link className="btn" to="/quiz">Retake</Link>
        <Link className="btn btn-secondary" to="/dashboard">Back to Dashboard</Link>
      </div>
    </div>
  )
}

