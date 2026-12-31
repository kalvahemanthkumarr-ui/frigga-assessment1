import { useState } from 'react'
import { GraduationCap } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { useAuth } from '../../context/AuthContext'
import './Auth.css'

export default function Login() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [submitting, setSubmitting] = useState(false)

  const submit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    try {
      const user = await login(form)
      toast.success(`Welcome back, ${user.name}`)
      navigate('/dashboard')
    } catch (error) {
      toast.error(error.response?.data?.message || 'Unable to log in')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <main className="auth-page">
      <section className="auth-hero">
        <div className="auth-brand"><span className="brand-mark"><GraduationCap size={22} /></span> PlaceMate</div>
        <div>
          <h1>Build your placement journey.</h1>
          <p>Connect with opportunities, track applications and manage campus recruitment from one professional workspace.</p>
        </div>
        <small>Campus Placement Management System</small>
      </section>
      <section className="auth-panel">
        <div className="auth-card">
          <h2>Welcome back</h2>
          <p>Sign in to continue to your workspace.</p>
          <form className="auth-form" onSubmit={submit}>
            <label className="field">Email address
              <input type="email" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="you@college.edu" />
            </label>
            <label className="field">Password
              <input type="password" required value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} placeholder="Enter your password" />
            </label>
            <button className="primary-button" disabled={submitting}>{submitting ? 'Signing in...' : 'Sign in'}</button>
          </form>
          <p className="auth-switch">New to PlaceMate? <Link to="/register">Create an account</Link></p>
        </div>
      </section>
    </main>
  )
}
