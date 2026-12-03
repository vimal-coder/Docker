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

  return (
    <div className="container">
      <header className="welcome">
        <h1>Welcome to User Register Website</h1>
        <p>Register your details quickly and view all saved users below.</p>
      </header>

      <div className="layout">
      <main className="main-col">
      <h2 className="section-title">User Details</h2>

      <form className="card" onSubmit={handleSubmit}>
        <label>
          Name
          <input
            type="text"
            name="name"
            value={form.name}
            onChange={handleChange}
            placeholder="Enter your name"
            required
          />
        </label>

        <label>
          Age
          <input
            type="number"
            name="age"
            value={form.age}
            onChange={handleChange}
            placeholder="Enter your age"
            min="1"
            max="120"
            required
          />
        </label>

        <label>
          Mobile Number
          <input
            type="tel"
            name="mobile"
            value={form.mobile}
            onChange={handleChange}
            placeholder="10 digit mobile number"
            maxLength={10}
            required
          />
        </label>

        <button type="submit" disabled={loading}>
          {loading ? 'Saving...' : 'Submit'}
        </button>

        {message && <p className={`message ${message.type}`}>{message.text}</p>}
      </form>

      <div className="card">
        <h2>Saved Users</h2>
        {users.length === 0 ? (
          <p className="empty">No users yet</p>
        ) : (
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
                  <td>{u.id}</td>
                  <td>{u.name}</td>
                  <td>{u.age}</td>
                  <td>{u.mobile}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
      </main>

      <aside className="card instructions">
        <h2>How to Register</h2>
        <ol>
          <li>
            <strong>Name:</strong> Enter your full name.
          </li>
          <li>
            <strong>Age:</strong> Enter a number between 1 and 120.
          </li>
          <li>
            <strong>Mobile Number:</strong> Enter exactly 10 digits, with no
            spaces, dashes or country code.
          </li>
          <li>
            Click <strong>Submit</strong> to save your details.
          </li>
          <li>
            A green message confirms success. A red message explains what to
            fix.
          </li>
          <li>
            Your entry appears in the <strong>Saved Users</strong> table.
          </li>
        </ol>
        <p className="note">All fields are required.</p>
      </aside>
      </div>
    </div>
  )
}

export default App
