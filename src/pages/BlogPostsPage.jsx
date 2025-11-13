import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

export default function BlogPostsPage() {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    async function load() {
      try {
        const res = await fetch('/mha-posts.json')
        if (!res.ok) throw new Error('Failed to fetch posts')
        const data = await res.json()
        setPosts(data)
      } catch (err) {
        setError('Could not load posts. Please refresh.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  if (loading) return <div className="container center"><p>Charging up quirks…</p></div>
  if (error) return <div className="container center"><p className="muted">{error}</p></div>

  return (
    <div className="container">
      <h1>Hero Course Feed</h1>
      <p className="muted">Canon-friendly posts from U.A. High</p>
      <div className="spacer"></div>
      <div className="grid">
        {posts.map((p, idx) => (
          <article key={p.id} className="post-card card-in" style={{animationDelay: (idx * 30) + 'ms'}}>
            <div className="row" style={{justifyContent:'space-between'}}>
              <span className="badge">Mission #{p.id}</span>
              <span className="badge chip-quirk">Quirk: Fetch</span>
            </div>
            <h3 style={{marginTop:'.5rem'}}>{p.title}</h3>
            <p className="muted">{p.body.slice(0, 140)}...</p>
            <Link to={`/posts/${p.id}`}>Enter Briefing →</Link>
          </article>
        ))}
      </div>
    </div>
  )
}
