import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../providers/AuthProvider.jsx'

export default function Auth() {
  const [isSignup, setIsSignup] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [displayName, setDisplayName] = useState('')
  const [error, setError] = useState('')
  const { login, signup } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname || '/dashboard'

  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    try {
      if (isSignup) {
        await signup(email, password, displayName)
      } else {
        await login(email, password)
      }
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message || 'Authentication failed')
    }
  }

  return (
    <div className="mx-auto max-w-md">
      <h1 className="mb-4 text-2xl font-bold">{isSignup ? 'Create account' : 'Login'}</h1>
      <form className="grid gap-3" onSubmit={onSubmit}>
        {isSignup && (
          <label className="grid gap-1">
            <span className="text-sm">Display name</span>
            <input className="input" value={displayName} onChange={(e) => setDisplayName(e.target.value)} required />
          </label>
        )}
        <label className="grid gap-1">
          <span className="text-sm">Email</span>
          <input className="input" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        </label>
        <label className="grid gap-1">
          <span className="text-sm">Password</span>
          <input className="input" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />
        </label>
        {error && <div className="text-sm text-red-600" role="alert">{error}</div>}
        <button type="submit" className="btn">{isSignup ? 'Sign up' : 'Login'}</button>
      </form>
      <button className="mt-3 text-sm underline" onClick={() => setIsSignup((v) => !v)}>
        {isSignup ? 'Have an account? Login' : "Don't have an account? Sign up"}
      </button>
    </div>
  )
}

