import React, { useEffect, useState } from 'react'
import { SavedScenario, loadHistory, saveScenario, deleteScenario } from '../utils/history'
import { Scenario } from '../types'

export default function ScenarioHistory({ onLoad }: { onLoad: (s: Scenario) => void }){
  const [list, setList] = useState<SavedScenario[]>([])

  useEffect(() => { setList(loadHistory()) }, [])

  const handleLoad = (s: SavedScenario) => { onLoad({ lat: s.lat, lon: s.lon, diameter: s.diameter, velocity: s.velocity, density: s.density }) }

  const handleDelete = (id: string) => { const next = deleteScenario(id); setList(next) }

  return (
    <div className="scenario-history card">
      <h4>Saved Scenarios</h4>
      {list.length === 0 && <div>No saved scenarios yet. Click 'Save' after running a scenario.</div>}
      <ul>
        {list.map(s => (
          <li key={s.id}>
            <div className="row">
              <div className="meta"><strong>{s.name || s.createdAt.split('T')[0]}</strong><br/><small>{s.lat.toFixed(2)}, {s.lon.toFixed(2)}</small></div>
              <div className="actions">
                <button onClick={() => handleLoad(s)}>Load</button>
                <button onClick={() => handleDelete(s.id)}>Delete</button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}
