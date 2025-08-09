import clsx from 'clsx'

export default function QuestionCard({ question, selectedIndex, onSelect }) {
  return (
    <div className="card">
      <div className="mb-3 text-sm text-gray-500">Category: {question.category || 'General'}</div>
      <h2 className="mb-4 text-lg font-semibold">{question.question}</h2>
      <ul className="grid gap-2">
        {question.options.map((opt, idx) => (
          <li key={idx}>
            <button
              aria-pressed={selectedIndex === idx}
              className={clsx(
                'w-full rounded-md border px-3 py-2 text-left',
                selectedIndex === idx
                  ? 'border-blue-600 bg-blue-50 dark:bg-blue-900/40'
                  : 'border-gray-300 hover:bg-gray-50 dark:border-gray-700 dark:hover:bg-gray-700'
              )}
              onClick={() => onSelect(idx)}
            >
              {opt}
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

