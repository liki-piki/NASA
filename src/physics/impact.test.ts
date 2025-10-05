import { describe, it, expect } from 'vitest'
import { computeImpact } from './impact'

describe('computeImpact', () => {
  it('computes energy and hazards for a medium meteor', () => {
    const s = { lat: 0, lon: 0, diameter: 20, velocity: 20000, density: 3000 }
    const r = computeImpact(s)
    expect(r.mass).toBeGreaterThan(0)
    expect(r.energyJ).toBeGreaterThan(0)
    expect(Array.isArray(r.hazards)).toBe(true)
  })

  it('handles very small diameters', () => {
    const s = { lat: 0, lon: 0, diameter: 0.1, velocity: 11000, density: 1000 }
    const r = computeImpact(s)
    expect(r.energyJ).toBeGreaterThanOrEqual(0)
  })
})
