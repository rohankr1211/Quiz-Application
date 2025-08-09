import { doc, getDoc, setDoc } from 'firebase/firestore'
import { dbOrNull } from './firebase.js'

export async function getUserProfile(uid) {
  const db = dbOrNull()
  if (!db) {
    const raw = localStorage.getItem('demo_user_profile')
    return raw ? JSON.parse(raw) : { role: 'admin' }
  }
  const ref = doc(db, 'users', uid)
  const snap = await getDoc(ref)
  return snap.exists() ? snap.data() : null
}

export async function saveUserProfile(uid, data) {
  const db = dbOrNull()
  if (!db) {
    localStorage.setItem('demo_user_profile', JSON.stringify(data))
    return
  }
  const ref = doc(db, 'users', uid)
  await setDoc(ref, data, { merge: true })
}

