import React from 'react'
import { MapContainer, TileLayer, Marker, Circle, useMap, useMapEvents } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'

const center = [20, 0] as [number, number]

import { Scenario, ImpactResult } from '../types'

export default function MapView({ scenario, result, onMapClick }: { scenario: Scenario | null; result: ImpactResult | null; onMapClick?: (lat: number, lon: number) => void }) {
  return (
    <MapContainer {...({ center, zoom: 2, style: { height: '100%', width: '100%' } } as any)}>
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
      {onMapClick && <MapClickHandler onMapClick={onMapClick} />}
      {scenario && <ZoomToImpact lat={scenario.lat} lon={scenario.lon} />}
      {scenario && (
        <Marker position={[scenario.lat, scenario.lon] as any} />
      )}
      {result && result.hazards && scenario && result.hazards.map((h, i) => (
        <Circle key={i} {...({ center: [scenario.lat, scenario.lon], radius: h.radius, pathOptions: { color: h.color, weight: 1 }, pathOptionsFill: undefined, fillColor: h.color, fillOpacity: 0.12 } as any)} />
      ))}
    </MapContainer>
  )
}

function ZoomToImpact({ lat, lon }: { lat: number; lon: number }){
  const map = useMap()
  const doZoom = () => {
    try{
      map.setView([lat, lon], 8)
    }catch(e){
      // ignore
    }
  }

  return (
    <div className="map-control">
      <button onClick={doZoom} className="card">Zoom to impact</button>
    </div>
  )
}

function MapClickHandler({ onMapClick }: { onMapClick: (lat: number, lon: number) => void }){
  useMapEvents({
    click(e: any){
      const { lat, lng } = e.latlng
      onMapClick(lat, lng)
    }
  })
  return null
}
