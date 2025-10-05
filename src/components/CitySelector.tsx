import React, { useEffect, useState } from 'react'

interface City {
  name: string
  country?: string
  lat: number
  lon: number
  population?: number
}

export default function CitySelector({ onSelect }: { onSelect: (lat: number, lon: number, name?: string) => void }) {
  const [cities, setCities] = useState<City[]>([])
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<City[]>([])

  useEffect(() => {
    // public/cities5000.json is served at /cities5000.json
    fetch('/cities5000.json')
      .then(r => r.json())
      .then((data: City[]) => setCities(data))
      .catch(() => setCities([]))
  }, [])

  useEffect(() => {
    if (!query) return setResults([])
    const q = query.toLowerCase()
    setResults(cities.filter(c => c.name.toLowerCase().includes(q) || (c.country && c.country.toLowerCase().includes(q))).slice(0, 50))
  }, [query, cities])

  return (
    <div className="card">
      <h4>Pick a city</h4>
      <input placeholder="Search city or country" value={query} onChange={e => setQuery(e.target.value)} />
      <div style={{maxHeight:200,overflow:'auto',marginTop:8}}>
        {results.map((c, i) => (
          <div key={i} style={{padding:6,borderBottom:'1px solid rgba(255,255,255,0.04)',cursor:'pointer'}} onClick={() => onSelect(c.lat, c.lon, c.name)}>
            <strong>{c.name}</strong> {c.country ? `— ${c.country}` : ''} <span style={{opacity:0.7}}>({c.lat.toFixed(3)}, {c.lon.toFixed(3)})</span>
          </div>
        ))}
      </div>
    </div>
  )
}