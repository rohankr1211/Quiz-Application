import { Link } from 'react-router-dom'
import { useAuth } from '../providers/AuthProvider.jsx'

export default function Home() {
  const { user } = useAuth()
  return (
    <div className="grid gap-6">
      <div className="card">
        <h1 className="mb-2 text-2xl font-bold">Welcome to Quizzer</h1>
        <p className="text-gray-600 dark:text-gray-300">Practice quizzes with real-time scoring.</p>
      </div>
      <div className="flex gap-3">
        {!user ? (
          <Link to="/auth" className="btn" aria-label="Login or Signup">
            Get Started
          </Link>
        ) : (
          <>
            <Link to="/quiz" className="btn">Take Quiz</Link>
            <Link to="/dashboard" className="btn btn-secondary">Dashboard</Link>
          </>
        )}
      </div>
    </div>
  )
}

