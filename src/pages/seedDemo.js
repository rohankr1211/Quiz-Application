import data from '../assets/demo.seed.json'

export function ensureDemoSeed() {
  const key = 'demo_quiz_questions'
  const raw = localStorage.getItem(key)
  if (!raw) {
    localStorage.setItem(key, JSON.stringify(data))
    return
  }
  // Merge new questions by id if we update the seed file later
  try {
    const existing = JSON.parse(raw)
    const byId = new Map(existing.map((q) => [q.id, q]))
    let changed = false
    for (const q of data) {
      if (!byId.has(q.id)) {
        byId.set(q.id, q)
        changed = true
      }
    }
    if (changed) {
      const merged = Array.from(byId.values())
      localStorage.setItem(key, JSON.stringify(merged))
    }
  } catch {
    localStorage.setItem(key, JSON.stringify(data))
  }
}

