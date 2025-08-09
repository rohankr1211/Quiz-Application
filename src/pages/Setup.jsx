import { useNavigate } from 'react-router-dom'
import { useQuiz } from '../providers/QuizProvider.jsx'

export default function Setup() {
  const { categories, category, setCategory } = useQuiz()
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-md card">
      <h1 className="mb-4 text-2xl font-bold">Start a Quiz</h1>
      <label className="grid gap-1">
        <span className="text-sm">Category</span>
        <select className="input" value={category} onChange={(e) => setCategory(e.target.value)}>
          {categories.map((c) => (
            <option key={c} value={c}>{c}</option>
          ))}
        </select>
      </label>
      <button className="mt-4 btn" onClick={() => navigate('/quiz')}>Start</button>
    </div>
  )
}

