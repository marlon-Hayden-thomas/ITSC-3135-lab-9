import React, { useEffect, useState } from 'react'

export default function QuirkPowerup({ fireKey }) {
  const [show, setShow] = useState(false)
  useEffect(() => {
    if (!fireKey) return
    setShow(true)
    const t = setTimeout(() => setShow(false), 900)
    return () => clearTimeout(t)
  }, [fireKey])
  if (!show) return null
  return (
    <div className="powerup" aria-hidden="true">
      {Array.from({ length: 5 }).map((_, i) => <div key={i} className="orb" />)}
    </div>
  )
}
