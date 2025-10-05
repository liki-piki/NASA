import React from 'react'

export default function AgeSelector({ ageMode, onChange }: { ageMode: 'child'|'teen'|'adult'|'expert'; onChange: (a: any) => void }){
  return (
    <div className="age-selector card">
      <label>UI Mode:</label>
      <select value={ageMode} onChange={e => onChange(e.target.value)}>
        <option value="child">Child (simple)</option>
        <option value="teen">Teen (concise)</option>
        <option value="adult">Adult (default)</option>
        <option value="expert">Expert (detailed)</option>
      </select>
    </div>
  )
}
