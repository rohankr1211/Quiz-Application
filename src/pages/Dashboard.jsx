import { Link } from 'react-router-dom'
import { useAuth } from '../providers/AuthProvider.jsx'
import { useQuiz } from '../providers/QuizProvider.jsx'

export default function Dashboard() {
  const { user } = useAuth()
  const { questions } = useQuiz()
  const total = questions.length

  return (
    <div className="grid gap-6">
      <div className="card">
        <h2 className="text-xl font-semibold">Hello, {user?.displayName || user?.email}</h2>
        <p className="text-gray-600 dark:text-gray-300">Ready for a challenge?</p>
      </div>
      <div className="grid gap-3 md:grid-cols-2">
        <div className="card">
          <div className="mb-2 text-sm text-gray-500">Questions available</div>
          <div className="text-3xl font-bold">{total}</div>
        </div>
        <div className="card">
          <div className="mb-2 text-sm text-gray-500">Actions</div>
          <div className="flex gap-2">
            <Link to="/quiz" className="btn">Start Quiz</Link>
            {user?.isAdmin && <Link to="/admin" className="btn btn-secondary">Admin Panel</Link>}
          </div>
        </div>
      </div>
    </div>
  )
}

