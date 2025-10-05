import { Scenario } from '../types'

export interface SavedScenario extends Scenario {
  id: string
  name?: string
  createdAt: string
}

const KEY = 'meteor:scenarios'
const MAX = 10

function safeParse(v: string | null) {
  try { return v ? JSON.parse(v) : [] } catch (e) { return [] }
}

export function loadHistory(): SavedScenario[] {
  if (typeof localStorage === 'undefined') return []
  const raw = localStorage.getItem(KEY)
  return safeParse(raw) as SavedScenario[]
}

export function saveScenario(s: Scenario, name?: string): SavedScenario {
  const list = loadHistory()
  const saved: SavedScenario = { ...s, id: Date.now().toString(36), name, createdAt: new Date().toISOString() }
  list.unshift(saved)
  if (list.length > MAX) list.splice(MAX)
  try { localStorage.setItem(KEY, JSON.stringify(list)) } catch (e) { /* ignore */ }
  return saved
}

export function deleteScenario(id: string) {
  const list = loadHistory().filter(s => s.id !== id)
  try { localStorage.setItem(KEY, JSON.stringify(list)) } catch (e) {}
  return list
}

export function clearHistory() {
  try { localStorage.removeItem(KEY) } catch (e) {}
}
