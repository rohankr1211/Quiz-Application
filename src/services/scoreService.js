import { addDoc, collection, getDocs, query, where } from 'firebase/firestore'
import { dbOrNull } from './firebase.js'
import { nanoid } from '../utils/nanoid.js'

const LS_KEY_USER = (uid) => `demo_scores_${uid}`

export async function saveUserHighScore(uid, score) {
  const db = dbOrNull()
  if (!db) {
    const key = LS_KEY_USER(uid)
    const list = JSON.parse(localStorage.getItem(key) || '[]')
    list.push({ id: nanoid(), score, createdAt: Date.now() })
    localStorage.setItem(key, JSON.stringify(list))
    return
  }
  await addDoc(collection(db, 'scores'), { uid, score, createdAt: Date.now() })
}

export async function listUserHighScores(uid) {
  const db = dbOrNull()
  if (!db) {
    return JSON.parse(localStorage.getItem(LS_KEY_USER(uid)) || '[]')
  }
  const q = query(collection(db, 'scores'), where('uid', '==', uid))
  const snap = await getDocs(q)
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

