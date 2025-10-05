export interface Scenario {
  lat: number
  lon: number
  diameter: number
  velocity: number
  density: number
}

export interface Hazard {
  name: string
  radius: number
  color: string
}

export interface ImpactResult {
  mass: number
  energyJ: number
  energyTNT: number
  hazards: Hazard[]
}
