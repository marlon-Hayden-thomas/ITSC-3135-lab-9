import React, { useEffect, useMemo, useState } from 'react'

function loadInbox() {
  try {
    const raw = localStorage.getItem('support_inbox')
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}
function saveInbox(items) {
  localStorage.setItem('support_inbox', JSON.stringify(items))
}

export default function ContactPage() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [inbox, setInbox] = useState([])

  useEffect(() => { setInbox(loadInbox()) }, [])

  function handleSubmit(e) {
    e.preventDefault()
    if (!name.trim() || !email.trim() || !message.trim()) {
      alert('Please fill in all fields.')
      return
    }
    const entry = {
      id: Date.now(),
      alias: name.trim(),
      contact: email.trim(),
      details: message.trim(),
      when: new Date().toISOString()
    }
    const next = [entry, ...inbox]
    setInbox(next)
    saveInbox(next)
    setSent(true)
    setName(''); setEmail(''); setMessage('')
    setTimeout(() => setSent(false), 1500)
  }

  return (
    <div className="container">
      <h1>Support Course</h1>
      <p className="muted">Drop a message for the hero agency. (Client-side only for the lab.)</p>
      <div className="spacer"></div>

      <form onSubmit={handleSubmit} className="post-card" aria-label="contact form">
        <div className="field">
          <label htmlFor="cname">Hero Alias</label>
          <input id="cname" value={name} onChange={(e) => setName(e.target.value)} placeholder="Deku, Dynamight, etc." />
        </div>
        <div className="field">
          <label htmlFor="cemail">Contact Frequency</label>
          <input id="cemail" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
        </div>
        <div className="field">
          <label htmlFor="cmsg">Mission Details</label>
          <textarea id="cmsg" value={message} onChange={(e) => setMessage(e.target.value)} placeholder="Brief your request..." />
        </div>
        <button className="btn">{sent ? 'Sent!' : 'Send'}</button>
      </form>

      <div className="spacer"></div>

      <section className="post-card">
        <div className="row" style={{justifyContent:'space-between'}}>
          <h2 style={{margin:0}}>Support Inbox</h2>
          <span className="badge">Local Only</span>
        </div>
        {inbox.length === 0 ? (
          <p className="muted">No messages yet. Submit the form to add one.</p>
        ) : (
          <div className="stack">
            {inbox.map((it) => (
              <div key={it.id} className="comment">
                <strong>{it.alias}</strong>
                <p className="muted">{new Date(it.when).toLocaleString()} • {it.contact}</p>
                <p>{it.details}</p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}
