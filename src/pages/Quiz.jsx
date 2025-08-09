import { useEffect, useMemo, useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../providers/QuizProvider.jsx'
import { ensureDemoSeed } from './seedDemo.js'
import QuestionCard from '../components/QuestionCard.jsx'
import Timer from '../components/Timer.jsx'
import ProgressBar from '../components/ProgressBar.jsx'

const PER_QUESTION_SECONDS = 25

export default function Quiz() {
  const { questions, answers, recordAnswer, resetQuiz, sessionIndex, setIndexPersist } = useQuiz()
  const [index, setIndex] = useState(sessionIndex || 0)
  const navigate = useNavigate()

  useEffect(() => {
    resetQuiz()
    ensureDemoSeed()
  }, [])

  const current = questions[index]
  const total = questions.length
  const isLast = index === total - 1
  const selectedIndex = current ? answers[current.id] : undefined

  const onNext = useCallback(() => {
    if (isLast) {
      navigate('/results')
    } else {
      setIndex((i) => {
        const next = i + 1
        setIndexPersist(next)
        return next
      })
    }
  }, [isLast, navigate, setIndexPersist])

  const correctCount = useMemo(() => {
    return questions.reduce((acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc), 0)
  }, [answers, questions])

  if (!current) return <div>Loading or no questions available.</div>

  return (
    <div className="grid gap-4" onKeyDown={(e) => {
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') setIndex((i) => { const n = Math.max(0, i - 1); setIndexPersist(n); return n })
      if (e.key >= '1' && e.key <= '4') recordAnswer(current.id, Number(e.key) - 1)
    }} tabIndex={0}>
      <ProgressBar current={index} total={total - 1} />
      <div className="flex items-center justify-between">
        <div className="text-sm text-gray-600 dark:text-gray-300">Question {index + 1} of {total}</div>
        <Timer seconds={PER_QUESTION_SECONDS} onExpire={onNext} />
      </div>
      <QuestionCard
        question={current}
        selectedIndex={selectedIndex}
        onSelect={(idx) => recordAnswer(current.id, idx)}
      />
      <div className="flex items-center justify-between">
        <button className="btn btn-secondary" onClick={() => setIndex((i) => { const n = Math.max(0, i - 1); setIndexPersist(n); return n })} disabled={index === 0}>
          Previous
        </button>
        <button className="btn" onClick={onNext}>
          {isLast ? 'Finish' : 'Next'}
        </button>
      </div>
      <div className="text-sm text-gray-600 dark:text-gray-300">Current correct so far: {correctCount}</div>
    </div>
  )
}

