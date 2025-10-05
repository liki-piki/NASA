import React, { useState, useEffect } from 'react'
import MapView from './components/MapView'
import ScenarioForm from './components/ScenarioForm'
import { computeImpact } from './physics/impact'
import { Scenario, ImpactResult } from './types'
import Legend from './components/Legend'
import AgeSelector from './components/AgeSelector'
import ScenarioHistory from './components/ScenarioHistory'
import { saveScenario } from './utils/history'
import Instructions from './components/Instructions'

export default function App() {
  const [scenario, setScenario] = useState<Scenario | null>(null)
  const [result, setResult] = useState<ImpactResult | null>(null)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [lastParams, setLastParams] = useState({ diameter: 20, velocity: 20000, density: 3000 })
  const [ageMode, setAgeMode] = useState<'child'|'teen'|'adult'|'expert'>('adult')

  // localStorage keys
  const AGE_KEY = 'meteor:ageMode'
  const PARAMS_KEY = 'meteor:lastParams'

  // restore from localStorage on mount
  useEffect(() => {
    try{
      const a = localStorage.getItem(AGE_KEY)
      if (a === 'child' || a === 'teen' || a === 'adult' || a === 'expert') setAgeMode(a)
      const p = localStorage.getItem(PARAMS_KEY)
      if (p) setLastParams(JSON.parse(p))
    }catch(e){
      // ignore storage errors
    }
  }, [])

  // persist ageMode
  useEffect(() => {
    try{ localStorage.setItem(AGE_KEY, ageMode) }catch(e){}
  }, [ageMode])

  // persist lastParams
  useEffect(() => {
    try{ localStorage.setItem(PARAMS_KEY, JSON.stringify(lastParams)) }catch(e){}
  }, [lastParams])

  const runScenario = (s: Scenario) => {
    setScenario(s)
    const r = computeImpact(s)
    setResult(r)
    // ensure sidebar is visible when running
    setSidebarOpen(true)
    setLastParams({ diameter: s.diameter, velocity: s.velocity, density: s.density })
  }

  const [toast, setToast] = useState<string | null>(null)
  const [instructionsOpen, setInstructionsOpen] = useState(false)

  const handleSave = () => {
    if (!scenario) { setToast('No scenario to save'); setTimeout(() => setToast(null), 2000); return }
    saveScenario(scenario)
    setToast('Scenario saved')
    setTimeout(() => setToast(null), 1800)
  }

  const handleMapClick = (lat: number, lon: number) => {
    const s: Scenario = { lat, lon, diameter: lastParams.diameter, velocity: lastParams.velocity, density: lastParams.density }
    runScenario(s)
  }

  return (
    <div className="app">
      <header className="header">
        <div style={{display:'flex',alignItems:'center'}}>
          <h1>Meteor Risk Simulator</h1>
          <div className="subtitle">Simulate impacts • Visualize risk • Explore mitigation</div>
        </div>
        <div style={{display:'flex',gap:8}}>
          <button className="secondary" onClick={() => setInstructionsOpen(true)}>Instructions</button>
          <button className="toggle-btn" onClick={() => setSidebarOpen(v => !v)} aria-expanded={sidebarOpen}>
            {sidebarOpen ? 'Hide' : 'Show'} controls
          </button>
        </div>
      </header>
      <div style={{ textAlign: 'center', margin: '20px 0' }}>
      <h1>Welcome to My Website 🌐</h1>
      <p>This is my first deployed React site.</p>
      </div>
      <main className="main">
        <aside className={`sidebar ${sidebarOpen ? 'open' : 'closed'} age-${ageMode}`}>
          <AgeSelector ageMode={ageMode} onChange={setAgeMode} />
          <ScenarioForm onRun={runScenario} ageMode={ageMode} />
          {result && (
            <div className="results card">
              <h3>Results</h3>
              <div className="result-row"><strong>Mass:</strong> {(result.mass).toExponential(3)} kg</div>
              <div className="result-row"><strong>Energy:</strong> {(result.energyJ).toExponential(3)} J — {(result.energyTNT/1000).toFixed(2)} kilotons TNT</div>
              <h4>Hazards</h4>
              <ul>
                {result.hazards.map((h, i) => (
                  <li key={i}>{h.name}: {(h.radius/1000).toFixed(2)} km
                    {ageMode === 'child' && <div className="child-explain">This area could be damaged. Stay safe and tell an adult.</div>}
                    {ageMode === 'teen' && <div className="teen-explain">Large radius means strong blast/heat. See mitigation tools to the left.</div>}
                    {ageMode === 'expert' && <div className="expert-explain">Model: simplified kinetic energy scaling; consider running Monte Carlo for uncertainty.</div>}
                  </li>
                ))}
              </ul>
              <div style={{marginTop:8}}>
                <button onClick={handleSave}>Save scenario</button>
              </div>
            </div>
          )}
          <Legend />
          <ScenarioHistory onLoad={(s)=>{ runScenario(s) }} />
        </aside>
        {instructionsOpen && <Instructions onClose={() => setInstructionsOpen(false)} />}
        <div className="mapwrap">
          <MapView scenario={scenario} result={result} onMapClick={handleMapClick} />
        </div>
      </main>
    </div>
  )
}
