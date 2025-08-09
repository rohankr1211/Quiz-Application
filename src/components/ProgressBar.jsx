export default function ProgressBar({ current, total }) {
  const percent = total > 0 ? Math.round((current / total) * 100) : 0
  return (
    <div className="w-full">
      <div className="mb-1 flex justify-between text-xs text-gray-600 dark:text-gray-300">
        <span>Progress</span>
        <span>{percent}%</span>
      </div>
      <div className="h-2 w-full rounded bg-gray-200 dark:bg-gray-700">
        <div className="h-2 rounded bg-blue-600" style={{ width: `${percent}%` }} />
      </div>
    </div>
  )
}

