import { useState } from 'react'
import { useQuiz } from '../providers/QuizProvider.jsx'

const emptyForm = { id: null, question: '', options: ['', '', '', ''], correctIndex: 0, category: 'General' }

export default function Admin() {
  const { questions, adminUpsertQuestion, adminDeleteQuestion } = useQuiz()
  const [form, setForm] = useState(emptyForm)
  const [saving, setSaving] = useState(false)
  const [importText, setImportText] = useState('')

  const submit = async (e) => {
    e.preventDefault()
    setSaving(true)
    await adminUpsertQuestion(form)
    setForm(emptyForm)
    setSaving(false)
  }

  const edit = (q) => setForm({ id: q.id, question: q.question, options: [...q.options], correctIndex: q.correctIndex, category: q.category })

  return (
    <div className="grid gap-6">
      <div className="card">
        <h2 className="mb-3 text-xl font-semibold">Manage Questions</h2>
        <form className="grid gap-3" onSubmit={submit}>
          <label className="grid gap-1">
            <span className="text-sm">Question</span>
            <input className="input" value={form.question} onChange={(e) => setForm({ ...form, question: e.target.value })} required />
          </label>
          <div className="grid gap-2 md:grid-cols-2">
            {form.options.map((opt, idx) => (
              <label key={idx} className="grid gap-1">
                <span className="text-sm">Option {idx + 1}</span>
                <input
                  className="input"
                  value={opt}
                  onChange={(e) => {
                    const next = [...form.options]
                    next[idx] = e.target.value
                    setForm({ ...form, options: next })
                  }}
                  required
                />
              </label>
            ))}
          </div>
          <label className="grid gap-1">
            <span className="text-sm">Correct option index (0-3)</span>
            <input className="input" type="number" min={0} max={3} value={form.correctIndex} onChange={(e) => setForm({ ...form, correctIndex: Number(e.target.value) })} />
          </label>
          <label className="grid gap-1">
            <span className="text-sm">Category</span>
            <input className="input" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          </label>
          <div className="flex gap-2">
            <button className="btn" type="submit" disabled={saving}>{form.id ? 'Update' : 'Create'} Question</button>
            {form.id && (
              <button type="button" className="btn btn-secondary" onClick={() => setForm(emptyForm)}>Cancel</button>
            )}
          </div>
        </form>
      </div>

      <div className="card">
        <h3 className="mb-3 text-lg font-semibold">Existing Questions</h3>
        <div className="mb-3 flex flex-wrap gap-2">
          <button
            className="btn btn-secondary"
            onClick={() => {
              const blob = new Blob([JSON.stringify(questions, null, 2)], { type: 'application/json' })
              const url = URL.createObjectURL(blob)
              const a = document.createElement('a')
              a.href = url
              a.download = 'quiz-export.json'
              a.click()
              URL.revokeObjectURL(url)
            }}
          >
            Export JSON
          </button>
          <button
            className="btn"
            onClick={() => {
              const input = document.createElement('input')
              input.type = 'file'
              input.accept = 'application/json'
              input.onchange = async () => {
                const file = input.files?.[0]
                if (!file) return
                const text = await file.text()
                setImportText(text)
              }
              input.click()
            }}
          >
            Import JSON
          </button>
          {importText && (
            <button
              className="btn"
              onClick={async () => {
                try {
                  const parsed = JSON.parse(importText)
                  for (const q of parsed) {
                    await adminUpsertQuestion(q)
                  }
                  setImportText('')
                } catch (e) {
                  alert('Invalid JSON')
                }
              }}
            >
              Apply Import
            </button>
          )}
        </div>
        <ul className="grid gap-3">
          {questions.map((q) => (
            <li key={q.id} className="rounded border border-gray-200 p-3 dark:border-gray-800">
              <div className="font-medium">{q.question}</div>
              <div className="text-sm text-gray-600 dark:text-gray-300">Category: {q.category}</div>
              <div className="mt-2 grid gap-1 text-sm">
                {q.options.map((opt, idx) => (
                  <div key={idx} className={idx === q.correctIndex ? 'font-semibold text-green-700' : ''}>
                    {idx + 1}. {opt}
                  </div>
                ))}
              </div>
              <div className="mt-3 flex gap-2">
                <button className="btn btn-secondary" onClick={() => edit(q)}>Edit</button>
                <button className="btn" onClick={() => adminDeleteQuestion(q.id)}>Delete</button>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

