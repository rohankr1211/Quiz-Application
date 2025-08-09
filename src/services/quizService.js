import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  serverTimestamp,
  setDoc,
} from 'firebase/firestore'
import { dbOrNull } from './firebase.js'
import { nanoid } from '../utils/nanoid.js'

const LS_KEY = 'demo_quiz_questions'

function getLocal() {
  const raw = localStorage.getItem(LS_KEY)
  return raw ? JSON.parse(raw) : []
}

function setLocal(items) {
  localStorage.setItem(LS_KEY, JSON.stringify(items))
}

export async function listQuizzes() {
  const db = dbOrNull()
  if (!db) return getLocal()
  const snap = await getDocs(collection(db, 'quizzes'))
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }))
}

export async function upsertQuiz(question) {
  const db = dbOrNull()
  const data = {
    question: question.question,
    options: question.options,
    correctIndex: question.correctIndex,
    category: question.category || 'General',
    updatedAt: Date.now(),
  }
  if (!db) {
    const items = getLocal()
    if (question.id) {
      const updated = items.map((q) => (q.id === question.id ? { ...q, ...data } : q))
      setLocal(updated)
      return { id: question.id, ...data }
    }
    const id = nanoid()
    const next = [...items, { id, ...data }]
    setLocal(next)
    return { id, ...data }
  }
  if (question.id) {
    const ref = doc(db, 'quizzes', question.id)
    await setDoc(ref, { ...data, updatedAt: serverTimestamp() }, { merge: true })
    return { id: question.id, ...data }
  }
  const col = collection(db, 'quizzes')
  const docRef = await addDoc(col, { ...data, createdAt: serverTimestamp(), updatedAt: serverTimestamp() })
  return { id: docRef.id, ...data }
}

export async function deleteQuizById(id) {
  const db = dbOrNull()
  if (!db) {
    const items = getLocal().filter((q) => q.id !== id)
    setLocal(items)
    return
  }
  await deleteDoc(doc(db, 'quizzes', id))
}

