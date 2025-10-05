import React from 'react'

export default function Instructions({ onClose }: { onClose: () => void }){
  return (
    <div className="instructions-overlay" role="dialog" aria-modal="true">
      <div className="instructions card">
        <header style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <h2>How to use Meteor Risk Simulator</h2>
          <button onClick={onClose} className="secondary">Close</button>
        </header>

        <section>
          <h3>Quick Start</h3>
          <ol>
            <li>Use the form to set an impact location (latitude, longitude) and physical parameters (diameter, velocity, density).</li>
            <li>Click "Run Scenario" to compute mass, energy, and hazard footprints.</li>
            <li>Click anywhere on the map to run a scenario at that point using the last used parameters.</li>
            <li>Use "Zoom to impact" to center the map on the selected point.</li>
            <li>Save scenarios to the history panel to load them later or delete when done.</li>
          </ol>
        </section>

        <section>
          <h3>UI Modes</h3>
          <p>Choose an age-based UI mode from the sidebar to simplify language (Child), use concise explanations (Teen), or view technical notes (Expert).</p>
        </section>

        <section>
          <h3>Models & Data</h3>
          <p>This prototype uses simplified kinetic-energy scaling to estimate hazard radii. Use caution: results are illustrative only.</p>
          <ul>
            <li>Asteroid parameters: diameter (m), density (kg/m³), velocity (m/s)</li>
            <li>Energy conversion: E = 0.5 * m * v²; 1 ton TNT = 4.184e9 J</li>
          </ul>
        </section>

        <section>
          <h3>Tips for demo</h3>
          <ul>
            <li>Run a few scenarios with different diameters to show scaling of effects.</li>
            <li>Use the Save feature to hold multiple scenarios and switch between them.</li>
            <li>Record the map and explain assumptions (airburst vs ground impact not fully modeled).</li>
          </ul>
        </section>

        <footer style={{marginTop:12,display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <small>Data sources: NASA NEO API, JPL SBDB (for future integration). This app is a hackathon prototype.</small>
          <div>
            <button className="secondary" onClick={onClose}>Got it</button>
          </div>
        </footer>
      </div>
    </div>
  )
}
