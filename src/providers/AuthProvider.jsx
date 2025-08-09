import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import {
  getAuth,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { appOrNull } from '../services/firebase.js'
import { getUserProfile, saveUserProfile } from '../services/userService.js'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const app = appOrNull()
    if (!app) {
      const stored = localStorage.getItem('demo_user')
      if (stored) setUser(JSON.parse(stored))
      setLoading(false)
      return
    }
    const auth = getAuth()
    const unsub = onAuthStateChanged(auth, async (fbUser) => {
      if (fbUser) {
        const profile = await getUserProfile(fbUser.uid)
        const isAdmin = profile?.role === 'admin'
        setUser({ uid: fbUser.uid, email: fbUser.email, displayName: fbUser.displayName, isAdmin })
      } else {
        setUser(null)
      }
      setLoading(false)
    })
    return () => unsub?.()
  }, [])

  const login = async (email, password) => {
    const app = appOrNull()
    if (!app) {
      const demo = { uid: 'demo', email, displayName: 'Demo User', isAdmin: true }
      localStorage.setItem('demo_user', JSON.stringify(demo))
      setUser(demo)
      return demo
    }
    const auth = getAuth()
    const cred = await signInWithEmailAndPassword(auth, email, password)
    return cred.user
  }

  const signup = async (email, password, displayName) => {
    const app = appOrNull()
    if (!app) {
      const demo = { uid: 'demo', email, displayName: displayName || 'Demo User', isAdmin: true }
      localStorage.setItem('demo_user', JSON.stringify(demo))
      setUser(demo)
      return demo
    }
    const auth = getAuth()
    const cred = await createUserWithEmailAndPassword(auth, email, password)
    if (displayName) await updateProfile(cred.user, { displayName })
    await saveUserProfile(cred.user.uid, { role: 'user', displayName })
    return cred.user
  }

  const logout = async () => {
    const app = appOrNull()
    if (!app) {
      localStorage.removeItem('demo_user')
      setUser(null)
      return
    }
    const auth = getAuth()
    await signOut(auth)
  }

  const value = useMemo(() => ({ user, loading, login, signup, logout }), [user, loading])

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const ctx = useContext(AuthContext)
  if (!ctx) throw new Error('useAuth must be used within AuthProvider')
  return ctx
}

