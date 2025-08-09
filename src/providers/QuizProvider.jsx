import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { listQuizzes, upsertQuiz, deleteQuizById } from '../services/quizService.js'
import { ensureDemoSeed } from '../pages/seedDemo.js'

const QuizContext = createContext(null)

export function QuizProvider({ children }) {
  const [questions, setQuestions] = useState([])
  const [answers, setAnswers] = useState({})
  const [loading, setLoading] = useState(true)
  const [category, setCategory] = useState('All')
  const [sessionIndex, setSessionIndex] = useState(0)

  useEffect(() => {
    let mounted = true
    ;(async () => {
      setLoading(true)
      ensureDemoSeed()
      const data = await listQuizzes()
      if (mounted) setQuestions(data)
      setLoading(false)
    })()
    return () => { mounted = false }
  }, [])

  const recordAnswer = (questionId, selectedIndex) => {
    setAnswers((prev) => ({ ...prev, [questionId]: selectedIndex }))
    try { sessionStorage.setItem('answers', JSON.stringify({ ...answers, [questionId]: selectedIndex })) } catch {}
  }

  const resetQuiz = () => {
    setAnswers({})
    setSessionIndex(0)
    try { sessionStorage.removeItem('answers'); sessionStorage.removeItem('index') } catch {}
  }

  useEffect(() => {
    try {
      const saved = sessionStorage.getItem('answers')
      if (saved) setAnswers(JSON.parse(saved))
      const idx = Number(sessionStorage.getItem('index'))
      if (Number.isFinite(idx) && idx >= 0) setSessionIndex(idx)
    } catch {}
  }, [])

  const setIndexPersist = (idx) => {
    setSessionIndex(idx)
    try { sessionStorage.setItem('index', String(idx)) } catch {}
  }

  const adminUpsertQuestion = async (question) => {
    const saved = await upsertQuiz(question)
    setQuestions((prev) => {
      const exists = prev.some((q) => q.id === saved.id)
      return exists ? prev.map((q) => (q.id === saved.id ? saved : q)) : [...prev, saved]
    })
    return saved
  }

  const adminDeleteQuestion = async (id) => {
    await deleteQuizById(id)
    setQuestions((prev) => prev.filter((q) => q.id !== id))
  }

  const categories = useMemo(() => ['All', ...Array.from(new Set(questions.map((q) => q.category || 'General')))], [questions])

  const filteredQuestions = useMemo(
    () => (category === 'All' ? questions : questions.filter((q) => (q.category || 'General') === category)),
    [questions, category]
  )

  const value = useMemo(
    () => ({
      questions: filteredQuestions,
      allQuestions: questions,
      answers,
      loading,
      recordAnswer,
      resetQuiz,
      adminUpsertQuestion,
      adminDeleteQuestion,
      category,
      categories,
      setCategory,
      sessionIndex,
      setIndexPersist,
    }),
    [filteredQuestions, questions, answers, loading, category, categories, sessionIndex]
  )

  return <QuizContext.Provider value={value}>{children}</QuizContext.Provider>
}

export function useQuiz() {
  const ctx = useContext(QuizContext)
  if (!ctx) throw new Error('useQuiz must be used within QuizProvider')
  return ctx
}

