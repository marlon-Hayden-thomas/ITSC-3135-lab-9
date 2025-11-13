import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext.jsx'
import QuirkPowerup from './QuirkPowerup.jsx'

export default function Navbar() {
  const { themeName, setThemeName, toggle, themes } = useTheme()
  const [fireKey, setFireKey] = useState(0)

  function handleThemeChange(e) {
    const next = e.target.value
    setThemeName(next)
    setFireKey(k => k + 1)
  }

  const label = themeName === 'villain' ? 'Switch to Hero' : 'Switch to Villain'

  return (
    <nav className="navbar">
      <div className="brand">
        <div className="ua-shield" aria-hidden="true" />
        <div>
          <div style={{fontSize: '0.8rem', fontWeight: 800, letterSpacing: '1px'}}>U.A. BLOG</div>
          <div className="hero-banner">Plus Ultra!</div>
        </div>
      </div>
      <div className="nav-links">
        <Link to="/">Feed</Link>
        <Link to="/contact">Support Course</Link>

        <select className="theme-select" value={themeName} onChange={handleThemeChange} aria-label="Select MHA theme">
          {themes.map(t => <option key={t} value={t}>{t.charAt(0).toUpperCase() + t.slice(1)}</option>)}
        </select>

        <button className="btn" onClick={() => { toggle(); setFireKey(k => k + 1) }} aria-label={label} title={label}>
          {themeName === 'villain' ? 'Hero Mode' : 'Villain Mode'}
        </button>
      </div>
      <QuirkPowerup fireKey={fireKey} />
    </nav>
  )
}
