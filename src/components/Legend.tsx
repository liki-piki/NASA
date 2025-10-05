import React from 'react'

export default function Legend(){
  return (
    <div className="legend card">
      <h4>Legend</h4>
      <div><span className="swatch" style={{background:'#ff7a59'}}></span> Blast radius</div>
      <div><span className="swatch" style={{background:'#ef476f'}}></span> Thermal radius</div>
      <div><span className="swatch" style={{background:'#8d6e63'}}></span> Crater</div>
    </div>
  )
}
