import React, { useState } from 'react'
import { Scenario } from '../types'
import CitySelector from './CitySelector'

interface ScenarioFormProps {
  onRun: (s: Scenario) => void
  ageMode: 'child' | 'teen' | 'adult' | 'expert'
}

export default function ScenarioForm({ onRun, ageMode }: ScenarioFormProps) {
  const [lat, setLat] = useState<number>(0)
  const [lon, setLon] = useState<number>(0)
  const [diameter, setDiameter] = useState<number>(20) // meters
  const [velocity, setVelocity] = useState<number>(20000) // m/s
  const [density, setDensity] = useState<number>(3000) // kg/m3

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    onRun({ lat, lon, diameter, velocity, density })
  }

  return (
    <>
      <CitySelector onSelect={(lat: number, lon: number) => {
        const s = { lat, lon, diameter, velocity, density }
        onRun(s)
      }} />
      <form onSubmit={submit} className="form">
        <label>
          Latitude
          <input
            type="number"
            value={lat}
            onChange={e => setLat(Number((e.target as HTMLInputElement).value))}
          />
        </label>
        <label>
          Longitude
          <input
            type="number"
            value={lon}
            onChange={e => setLon(Number((e.target as HTMLInputElement).value))}
          />
        </label>
        <label>
          Diameter (m)
          <input
            type="number"
            value={diameter}
            onChange={e => setDiameter(Number((e.target as HTMLInputElement).value))}
          />
        </label>
        <label>
          Velocity (m/s)
          <input
            type="number"
            value={velocity}
            onChange={e => setVelocity(Number((e.target as HTMLInputElement).value))}
          />
        </label>
        <label>
          Density (kg/m³)
          <input
            type="number"
            value={density}
            onChange={e => setDensity(Number((e.target as HTMLInputElement).value))}
          />
        </label>
        <button type="submit">Run Scenario</button>
      </form>
    </>
  )
}
