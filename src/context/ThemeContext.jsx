import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'

const THEMES = ['hero', 'villain', 'deku', 'bakugo', 'todoroki']
const ThemeContext = createContext()

export function ThemeProvider({ children }) {
  const getInitial = () => {
    const saved = localStorage.getItem('themeName')
    if (saved && THEMES.includes(saved)) return saved
    return 'hero'
  }
  const [themeName, setThemeName] = useState(getInitial())

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', themeName)
    localStorage.setItem('themeName', themeName)
  }, [themeName])

  const toggle = () => setThemeName(t => (t === 'villain' ? 'hero' : 'villain'))

  const value = useMemo(() => ({ themeName, setThemeName, toggle, themes: THEMES }), [themeName])
  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() { return useContext(ThemeContext) }
