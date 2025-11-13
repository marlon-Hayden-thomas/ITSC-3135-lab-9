import React, { useState } from 'react'

export default function CommentForm({ postId, onAdd }) {
  const [name, setName] = useState('')
  const [body, setBody] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(e) {
    e.preventDefault()
    setError(null)
    if (!name.trim() || !body.trim()) {
      setError('Please fill out both fields.')
      return
    }
    setSubmitting(true)
    try {
      // simulate server latency
      await new Promise(r => setTimeout(r, 300))
      const newComment = { id: Date.now(), name, body }
      onAdd(newComment)
      setName('')
      setBody('')
    } catch (err) {
      setError('There was an error posting your comment. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form onSubmit={handleSubmit} className="post-card" aria-label="comment form">
      <h3>Add a report</h3>
      <div className="field">
        <label htmlFor="name">Codename</label>
        <input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Deku, Ingenium, etc." />
      </div>
      <div className="field">
        <label htmlFor="comment">Details</label>
        <textarea id="comment" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Share intel..." />
      </div>
      {error && <p className="muted">{error}</p>}
      <button className="btn" disabled={submitting}>{submitting ? 'Posting...' : 'Post Comment'}</button>
    </form>
  )
}
