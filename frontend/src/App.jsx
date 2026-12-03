import { useEffect, useState } from 'react'
import './App.css'

const API_URL = '/api/users'
const emptyForm = { name: '', age: '', mobile: '' }

function App() {
  const [form, setForm] = useState(emptyForm)
  const [users, setUsers] = useState([])
  const [message, setMessage] = useState(null)
  const [loading, setLoading] = useState(false)

  const loadUsers = async () => {
    try {
      const res = await fetch(API_URL)
      if (!res.ok) throw new Error('Failed to load users')
      setUsers(await res.json())
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    }
  }

  useEffect(() => {
    loadUsers()
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage(null)

    if (!/^[0-9]{10}$/.test(form.mobile)) {
      setMessage({ type: 'error', text: 'Mobile number must be exactly 10 digits' })
      return
    }

    setLoading(true)
    try {
      const res = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          age: Number(form.age),
          mobile: form.mobile,
        }),
      })
      const data = await res.json()
      if (!res.ok) {
        const detail = Array.isArray(data.detail)
          ? data.detail.map((d) => d.msg).join(', ')
          : data.detail
        throw new Error(detail || 'Failed to save user')
      }
      setMessage({ type: 'success', text: `Saved ${data.name} successfully` })
      setForm(emptyForm)
      loadUsers()
    } catch (err) {
      setMessage({ type: 'error', text: err.message })
    } finally {
      setLoading(false)
    }
  }

  const initials = (name) =>
    name
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((w) => w[0].toUpperCase())
      .join('')

  const steps = [
    { title: 'Enter your name', text: 'Type your full name as you want it saved.' },
    { title: 'Add your age', text: 'Use a number between 1 and 120.' },
    {
      title: 'Mobile number',
      text: 'Exactly 10 digits, with no spaces, dashes or country code.',
    },
    { title: 'Click Register', text: 'Your details are saved right away.' },
    {
      title: 'Check the result',
      text: 'Green means saved. Red explains what to fix.',
    },
  ]

  return (
    <div className="page">
      <div className="blob blob-1" />
      <div className="blob blob-2" />

      <div className="container">
        <header className="hero">
          <div className="hero-text">
            <span className="badge">✨ Quick &amp; easy sign up</span>
            <h1>Welcome to User Register Website</h1>
            <p>Register your details in seconds and see everyone who has joined.</p>
          </div>
          <div className="stat">
            <span className="stat-number">{users.length}</span>
            <span className="stat-label">Registered users</span>
          </div>
        </header>

        <div className="layout">
          <main className="main-col">
            <form className="card" onSubmit={handleSubmit}>
              <div className="card-head">
                <h2>📝 User Details</h2>
                <p>Fill in the form below to register.</p>
              </div>

              <label>
                Name
                <div className="field">
                  <span className="field-icon">👤</span>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter your name"
                    required
                  />
                </div>
              </label>

              <div className="row">
                <label>
                  Age
                  <div className="field">
                    <span className="field-icon">🎂</span>
                    <input
                      type="number"
                      name="age"
                      value={form.age}
                      onChange={handleChange}
                      placeholder="Your age"
                      min="1"
                      max="120"
                      required
                    />
                  </div>
                </label>

                <label>
                  Mobile Number
                  <div className="field">
                    <span className="field-icon">📱</span>
                    <input
                      type="tel"
                      name="mobile"
                      value={form.mobile}
                      onChange={handleChange}
                      placeholder="10 digit number"
                      maxLength={10}
                      required
                    />
                  </div>
                </label>
              </div>

              <button type="submit" disabled={loading}>
                {loading ? <span className="spinner" /> : 'Register →'}
              </button>

              {message && (
                <p className={`message ${message.type}`}>
                  {message.type === 'success' ? '✅' : '⚠️'} {message.text}
                </p>
              )}
            </form>

            <div className="card">
              <div className="card-head row-between">
                <h2>👥 Saved Users</h2>
                <span className="count">{users.length}</span>
              </div>
              {users.length === 0 ? (
                <div className="empty">
                  <span>🗂️</span>
                  <p>No users yet. Be the first to register!</p>
                </div>
              ) : (
                <div className="table-wrap">
                  <table>
                    <thead>
                      <tr>
                        <th>ID</th>
                        <th>Name</th>
                        <th>Age</th>
                        <th>Mobile</th>
                      </tr>
                    </thead>
                    <tbody>
                      {users.map((u) => (
                        <tr key={u.id}>
                          <td className="muted">#{u.id}</td>
                          <td>
                            <div className="user">
                              <span className="avatar">{initials(u.name)}</span>
                              {u.name}
                            </div>
                          </td>
                          <td>{u.age}</td>
                          <td className="mono">{u.mobile}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </main>

          <aside className="card instructions">
            <div className="card-head">
              <h2>📋 How to Register</h2>
              <p>Follow these simple steps.</p>
            </div>
            <ol className="steps">
              {steps.map((s, i) => (
                <li key={s.title}>
                  <span className="step-num">{i + 1}</span>
                  <div>
                    <strong>{s.title}</strong>
                    <p>{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="note">💡 All fields are required.</div>
          </aside>
        </div>

        <footer className="footer">© {new Date().getFullYear()} User Register Website</footer>
      </div>
    </div>
  )
}

export default App
