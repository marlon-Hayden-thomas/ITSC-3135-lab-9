import React, { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import CommentForm from '../components/CommentForm.jsx'

function getLocalComments(postId) {
  try {
    const raw = localStorage.getItem('comments_' + postId)
    if (!raw) return []
    return JSON.parse(raw)
  } catch {
    return []
  }
}

function saveLocalComment(postId, c) {
  const arr = getLocalComments(postId)
  arr.unshift(c)
  localStorage.setItem('comments_' + postId, JSON.stringify(arr))
}

export default function IndividualPostPage() {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [author, setAuthor] = useState(null)
  const [comments, setComments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        setLoading(true)
        setError(null)
        const [postsRes, usersRes, commentsRes] = await Promise.all([
          fetch('/mha-posts.json'),
          fetch('/mha-users.json'),
          fetch('/mha-comments.json'),
        ])
        if (!postsRes.ok || !usersRes.ok || !commentsRes.ok) throw new Error('Failed data')
        const posts = await postsRes.json()
        const users = await usersRes.json()
        const commentMap = await commentsRes.json()

        const p = posts.find(x => String(x.id) === String(id))
        if (!p) throw new Error('Post not found')
        setPost(p)
        const u = users.find(u => u.id === p.userId)
        setAuthor(u || null)

        const serverComments = commentMap[String(id)] || []
        const local = getLocalComments(id)
        setComments([...local, ...serverComments])
      } catch (err) {
        setError('Failed to load post details. Please try again.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [id])

  function handleAddComment(newComment) {
    // Persist locally so it stays after reloads
    saveLocalComment(id, newComment)
    setComments((prev) => [newComment, ...prev])
  }

  if (loading) return <div className="container center"><p>Loading mission briefing…</p></div>
  if (error) return <div className="container center"><p className="muted">{error}</p></div>
  if (!post) return <div className="container"><p className="muted">Post not found.</p></div>

  return (
    <div className="container">
      <Link to="/">← Back to Feed</Link>
      <div className="spacer"></div>
      <article className="post-card card-in">
        <div className="row" style={{justifyContent:'space-between'}}>
          <span className="badge">Mission #{post.id}</span>
          <span className="badge chip-quirk">Quirk: Details</span>
        </div>
        <h1 style={{marginTop:'.4rem'}}>{post.title}</h1>
        <p>{post.body}</p>
        <div className="spacer"></div>
        <div className="row">
          <span className="badge">Pro Hero</span>
          {author ? (
            <span className="muted">{author.name} • {author.email}</span>
          ) : (
            <span className="muted">Loading hero profile…</span>
          )}
        </div>
        <div className="spacer"></div>
        <div className="row">
          <span className="badge">Filed</span>
          <span className="muted">{new Date().toLocaleDateString()}</span>
        </div>
      </article>

      <div className="spacer"></div>

      <section className="stack">
        <h2>Comms Channel</h2>
        {comments.length === 0 ? (
          <p className="muted">No intel yet. Be the first to report!</p>
        ) : (
          <div className="stack">
            {comments.map((c) => (
              <div key={c.id + String(c.name)} className="comment">
                <strong>{c.name}</strong>
                <p className="muted">{c.body}</p>
              </div>
            ))}
          </div>
        )}
      </section>

      <div className="spacer"></div>
      <CommentForm postId={id} onAdd={handleAddComment} />
    </div>
  )
}
