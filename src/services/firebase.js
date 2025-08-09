import { initializeApp, getApps } from 'firebase/app'
import { getAuth } from 'firebase/auth'
import { getFirestore } from 'firebase/firestore'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID,
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
  appId: import.meta.env.VITE_FIREBASE_APP_ID,
}

export function appOrNull() {
  const hasAll = Object.values(firebaseConfig).every((v) => typeof v === 'string' && v.length > 0)
  if (!hasAll) return null
  return getApps()[0] || initializeApp(firebaseConfig)
}

export function authOrNull() {
  const app = appOrNull()
  return app ? getAuth(app) : null
}

export function dbOrNull() {
  const app = appOrNull()
  return app ? getFirestore(app) : null
}

