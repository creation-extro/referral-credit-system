import React, { useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

export default function Register() {
  const navigate = useNavigate()
  const { register, loading, token } = useAuth()
  const location = useLocation()
  const [form, setForm] = useState({ name: '', email: '', password: '', referralCode: '' })
  const [error, setError] = useState('')

  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const r = params.get('r')
    if (r) setForm(f => ({ ...f, referralCode: r }))
  }, [location.search])

  useEffect(() => { if (token) navigate('/dashboard') }, [token, navigate])

  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })
  const onSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const res = await register(form)
    if (!res.ok) setError(res.message)
  }

  return (
    <div className="max-w-md mx-auto">
      <h1 className="text-2xl font-semibold mb-4">Create account</h1>
      <form onSubmit={onSubmit} className="space-y-4 card">
        <div>
          <label className="block text-sm mb-1">Name</label>
          <input className="input" name="name" value={form.name} onChange={onChange} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Email</label>
          <input className="input" type="email" name="email" value={form.email} onChange={onChange} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Password</label>
          <input className="input" type="password" name="password" value={form.password} onChange={onChange} required />
        </div>
        <div>
          <label className="block text-sm mb-1">Referral Code (optional)</label>
          <input className="input" name="referralCode" value={form.referralCode} onChange={onChange} />
        </div>
        {error && <div className="text-red-600 text-sm">{error}</div>}
        <button className="btn w-full" disabled={loading}>{loading ? 'Creating...' : 'Register'}</button>
      </form>
    </div>
  )
}


