import React, { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { api } from '../utils/api'
import StatCard from '../components/StatCard'

export default function Dashboard() {
  const { user } = useAuth()
  const [stats, setStats] = useState(null)
  const [copied, setCopied] = useState(false)
  const [message, setMessage] = useState('')

  const loadStats = async () => {
    try {
      const data = await api.get('/api/dashboard')
      setStats(data)
    } catch (e) {
      // no-op
    }
  }

  useEffect(() => { loadStats() }, [])

  const copyLink = async () => {
    if (!stats?.referralLink) return
    await navigator.clipboard.writeText(stats.referralLink)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  const buyProduct = async () => {
    setMessage('')
    try {
      const res = await api.post('/api/purchase', {})
      setMessage(res.message)
      await loadStats()
    } catch (e) {
      setMessage(e.message)
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Welcome, {user?.name}</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <StatCard title="Referred Users" value={stats?.totalReferred ?? '-'} />
        <StatCard title="Converted Users" value={stats?.convertedUsers ?? '-'} />
        <StatCard title="Total Credits" value={stats?.totalCredits ?? '-'} />
      </div>

      <div className="card flex items-center justify-between gap-3">
        <div className="truncate">
          <div className="text-sm text-gray-500">Your referral link</div>
          <div className="text-sm font-mono truncate">{stats?.referralLink || '...'}</div>
        </div>
        <button className="btn" onClick={copyLink}>{copied ? 'Copied!' : 'Copy'}</button>
      </div>

      <div className="card space-y-3">
        <div className="text-sm text-gray-600">Simulate a product purchase</div>
        <button className="btn w-full" onClick={buyProduct}>Buy Product</button>
        {message && <div className="text-sm text-blue-700">{message}</div>}
      </div>
    </div>
  )
}


