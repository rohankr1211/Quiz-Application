import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../providers/AuthProvider.jsx'

export function ProtectedRoute({ children, requireAdmin = false }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) return <div className="py-12 text-center">Loading...</div>
  if (!user) return <Navigate to="/auth" replace state={{ from: location }} />
  if (requireAdmin && !user.isAdmin) return <Navigate to="/" replace />

  return children
}

