export function computeImpact(scenario: any) {
  const { diameter, velocity, density } = scenario
  const radius = diameter / 2
  const volume = (4 / 3) * Math.PI * Math.pow(radius, 3)
  const mass = volume * density
  const energyJ = 0.5 * mass * Math.pow(velocity, 2)
  const energyTNT = energyJ / 4.184e9 // tons of TNT

  // Very simple empirical hazard radii (meters)
  // blast radius scales with cube root of energy
  const blastRadius = 1000 * Math.pow(energyTNT, 1 / 3)
  const thermalRadius = blastRadius * 0.8
  const craterRadius = diameter * 10

  const hazards = [
    { name: 'blast', radius: blastRadius, color: '#ff7a59' },
    { name: 'thermal', radius: thermalRadius, color: '#ef476f' },
    { name: 'crater', radius: craterRadius, color: '#8d6e63' },
  ]

  return {
    mass,
    energyJ,
    energyTNT,
    hazards,
  }
}
