import { Routes, Route, Navigate, Link } from 'react-router-dom'
import { ProtectedRoute } from './routes/ProtectedRoute.jsx'
import Home from './pages/Home.jsx'
import Auth from './pages/Auth.jsx'
import Dashboard from './pages/Dashboard.jsx'
import Quiz from './pages/Quiz.jsx'
import Results from './pages/Results.jsx'
import HighScores from './pages/HighScores.jsx'
import Admin from './pages/Admin.jsx'
import Setup from './pages/Setup.jsx'
import { ThemeToggle } from './components/ThemeToggle.jsx'
import { useAuth } from './providers/AuthProvider.jsx'

function Layout({ children }) {
  const { user, logout } = useAuth()
  return (
    <div className="min-h-dvh flex flex-col">
      <header className="border-b border-gray-200 dark:border-gray-800">
        <div className="container-app flex items-center justify-between py-3 gap-4">
          <Link to="/" className="text-lg font-bold">Quizzer</Link>
          <nav className="flex items-center gap-3">
            <Link className="hover:underline" to="/">Home</Link>
            {user && <Link className="hover:underline" to="/dashboard">Dashboard</Link>}
            {user && <Link className="hover:underline" to="/quiz">Take Quiz</Link>}
            {user && <Link className="hover:underline" to="/setup">Setup</Link>}
            {user && user.isAdmin && <Link className="hover:underline" to="/admin">Admin</Link>}
          </nav>
          <div className="flex items-center gap-2">
            <ThemeToggle />
            {!user ? (
              <Link className="btn" to="/auth">Login</Link>
            ) : (
              <button className="btn btn-secondary" onClick={logout}>Logout</button>
            )}
          </div>
        </div>
      </header>
      <main className="container-app flex-1 py-6">
        {children}
      </main>
      <footer className="border-t border-gray-200 dark:border-gray-800">
        <div className="container-app py-4 text-sm text-gray-500">
          Built with React, Firebase, and Tailwind
        </div>
      </footer>
    </div>
  )
}

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<Auth />} />
        <Route
          path="/dashboard"
          element={<ProtectedRoute><Dashboard /></ProtectedRoute>}
        />
        <Route
          path="/quiz"
          element={<ProtectedRoute><Quiz /></ProtectedRoute>}
        />
        <Route
          path="/setup"
          element={<ProtectedRoute><Setup /></ProtectedRoute>}
        />
        <Route
          path="/results"
          element={<ProtectedRoute><Results /></ProtectedRoute>}
        />
        <Route
          path="/scores"
          element={<ProtectedRoute><HighScores /></ProtectedRoute>}
        />
        <Route
          path="/admin"
          element={<ProtectedRoute requireAdmin><Admin /></ProtectedRoute>}
        />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  )
}
